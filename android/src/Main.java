package jp.hg3bj.retroclock;
import android.app.*;
import android.content.*;
import android.media.*;
import android.net.Uri;
import android.os.*;
import android.provider.Settings;
import android.view.*;
import android.webkit.*;
import android.widget.*;
import org.json.JSONObject;
public class Main extends Activity {
 WebView web;
 MediaPlayer preview;
 SharedPreferences p;
 NotificationManager nm;
 boolean solo;
 void keep(boolean on){
  if(on)getWindow().addFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  else getWindow().clearFlags(WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
 }
 void bars(){
  getWindow().getDecorView().setSystemUiVisibility(solo?5894:0);
 }
 void message(String s){Toast.makeText(this,s,Toast.LENGTH_LONG).show();}
 void page(String method){if(web!=null)web.evaluateJavascript("if(typeof "+method+"==='function')"+method+"()",null);}
 void openSettings(String a){
  try{startActivity(new Intent(a,Uri.parse("package:"+getPackageName())));}
  catch(Exception e){startActivity(new Intent(Settings.ACTION_APPLICATION_DETAILS_SETTINGS,Uri.parse("package:"+getPackageName())));}
 }
 boolean notifications(){return nm.areNotificationsEnabled() && nm.getNotificationChannel(Alarm.CHANNEL).getImportance()>0;}
 void audioStop(){if(preview!=null){preview.release();preview=null;}}
 public void onCreate(Bundle state){
  super.onCreate(state);p=Alarm.data(this);nm=getSystemService(NotificationManager.class);Alarm.channel(this);
  setVolumeControlStream(AudioManager.STREAM_ALARM);
  keep(p.getBoolean("awake",true));
  web=new WebView(this);web.setBackgroundColor(0xff101317);
  web.setOnApplyWindowInsetsListener((v,insets)->{
   v.setPadding(insets.getSystemWindowInsetLeft(),insets.getSystemWindowInsetTop(),insets.getSystemWindowInsetRight(),insets.getSystemWindowInsetBottom());return insets;});
  WebSettings s=web.getSettings();s.setJavaScriptEnabled(true);s.setDomStorageEnabled(true);
  s.setAllowContentAccess(false);s.setAllowFileAccess(false);s.setBlockNetworkLoads(true);
  web.setWebViewClient(new WebViewClient(){
   public boolean shouldOverrideUrlLoading(WebView view,WebResourceRequest req){return true;}
  });
  web.setWebChromeClient(new WebChromeClient());
  web.addJavascriptInterface(new Bridge(),"ClockDevice");
  setContentView(web);web.loadUrl("file:///android_asset/index.html");
  if(p.getBoolean("on",false)&&p.getLong("due",0)<System.currentTimeMillis()-60000)Alarm.schedule(this);
 }
 public void onWindowFocusChanged(boolean focus){super.onWindowFocusChanged(focus);if(focus)bars();}
 public void onResume(){super.onResume();if(web!=null){web.onResume();page("syncNative");}}
 public void onPause(){audioStop();if(web!=null)web.onPause();super.onPause();}
 public void onDestroy(){if(web!=null){web.destroy();web=null;}super.onDestroy();}
 public void onBackPressed(){web.evaluateJavascript("handleBack()",v->{if(!"true".equals(v))moveTaskToBack(true);});}
 public void onRequestPermissionsResult(int request,String[] permissions,int[] results){
  super.onRequestPermissionsResult(request,permissions,results);
  message(notifications()?"通知を許可しました。もう一度「保存してオン」を押してください。":"アラームを使うには通知を許可してください。");page("syncNative");
 }
 class Bridge {
  @JavascriptInterface public int theme(){return p.getInt("palette",0);}
  @JavascriptInterface public void setTheme(int id,String bg,String digit,String key,String keyInk,String screen){
   if(id<0||id>11)return;
   try{
    p.edit().putInt("palette",id).putInt("bg",android.graphics.Color.parseColor(bg))
     .putInt("led",android.graphics.Color.parseColor(digit)).putInt("primary",android.graphics.Color.parseColor(key))
     .putInt("contrast",android.graphics.Color.parseColor(keyInk)).putInt("screen",android.graphics.Color.parseColor(screen)).apply();
   }catch(IllegalArgumentException ignored){}
  }
  @JavascriptInterface public boolean awake(){return p.getBoolean("awake",true);}
  @JavascriptInterface public void display(boolean value){p.edit().putBoolean("awake",value).apply();runOnUiThread(()->keep(value));}
  @JavascriptInterface public void full(boolean value){runOnUiThread(()->{solo=value;bars();});}
  @JavascriptInterface public int battery(){return getSystemService(BatteryManager.class).getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY);}
  @JavascriptInterface public boolean plugged(){Intent i=registerReceiver(null,new IntentFilter(Intent.ACTION_BATTERY_CHANGED));return i!=null&&i.getIntExtra(BatteryManager.EXTRA_PLUGGED,0)!=0;}
  @JavascriptInterface public String config(){return p.getString("config","{}");}
  @JavascriptInterface public String status(){
   if(!p.getBoolean("on",false))return "OFF";
   if(!Alarm.allowed(Main.this)||!notifications())return "権限を確認";
   long later=p.getLong("later",0);
   return later>0?"再鳴動 "+android.text.format.DateFormat.format("HH:mm",later):"毎日 "+p.getString("at","07:00");
  }
  @JavascriptInterface public boolean canFull(){return Build.VERSION.SDK_INT<34||nm.canUseFullScreenIntent();}
  @JavascriptInterface public void allowFull(){runOnUiThread(()->openSettings("android.settings.MANAGE_APP_USE_FULL_SCREEN_INTENT"));}
  @JavascriptInterface public void permission(){runOnUiThread(()->{
   if(Build.VERSION.SDK_INT>=33&&checkSelfPermission("android.permission.POST_NOTIFICATIONS")!=0&&!p.getBoolean("asked",false)){
    p.edit().putBoolean("asked",true).apply();requestPermissions(new String[]{"android.permission.POST_NOTIFICATIONS"},1);
   }else if(!notifications()){
    startActivity(new Intent(Settings.ACTION_APP_NOTIFICATION_SETTINGS).putExtra(Settings.EXTRA_APP_PACKAGE,getPackageName()));
   }else if(!Alarm.allowed(Main.this))openSettings(Settings.ACTION_REQUEST_SCHEDULE_EXACT_ALARM);
   else openSettings(Settings.ACTION_APPLICATION_DETAILS_SETTINGS);
  });}
  @JavascriptInterface public String enable(String json){
   if(!notifications()||!Alarm.allowed(Main.this))return "permission";
   try{
    JSONObject o=new JSONObject(json); String t=o.getString("at");
    if(!t.matches("([01][0-9]|2[0-3]):[0-5][0-9]"))return "時刻を確認してください";
    SharedPreferences.Editor edit=p.edit().putString("at",t).putBoolean("on",true).remove("later").putString("config",json);
    for(String k:new String[]{"tone","vol","interval","rings"})edit.putInt(k,o.getInt(k));
    edit.putBoolean("rotate",o.getBoolean("rotate")).commit();
    if(!Alarm.schedule(Main.this)){disable();return "予約できませんでした";}
    return getSystemService(AudioManager.class).getStreamVolume(AudioManager.STREAM_ALARM)==0?"mute":"ok";
   }catch(Exception e){return "設定を確認してください";}
  }
  @JavascriptInterface public void disable(){p.edit().putBoolean("on",false).remove("later").commit();Alarm.schedule(Main.this);Alarm.finish(Main.this,false);}
  @JavascriptInterface public void test(int tone,int vol){runOnUiThread(()->{
   audioStop();try{preview=Sound.make(Main.this,tone,vol,false);preview.start();}catch(Exception e){message("試聴できません");}
  });}
  @JavascriptInterface public void quiet(){runOnUiThread(()->audioStop());}
  @JavascriptInterface public boolean ringing(){return Sound.playing;}
  @JavascriptInterface public void showAlarm(){runOnUiThread(()->{if(Sound.playing) startActivity(new Intent(Main.this,Ring.class));});}
 }
}
