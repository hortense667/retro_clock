package jp.hg3bj.retroclock;
import android.app.*;
import android.os.*;
import android.view.*;
import android.widget.*;
import android.content.*;
public class Ring extends Activity {
 Handler h=new Handler(Looper.getMainLooper());
 void button(LinearLayout box,String label,boolean more){
  SharedPreferences prefs=Alarm.data(this);Button b=new Button(this);b.setText(label);b.setTextSize(21);b.setTextColor(more?prefs.getInt("screen",0xff101317):prefs.getInt("contrast",0xff101317));
  b.setBackgroundColor(more?prefs.getInt("led",0xff92f6ce):prefs.getInt("primary",0xffffca52));
  b.setOnClickListener(v->{Alarm.finish(this,more);finish();});
  int dp=(int)(getResources().getDisplayMetrics().density*64);
  LinearLayout.LayoutParams lp=new LinearLayout.LayoutParams(dp*4,dp);lp.topMargin=dp/5;box.addView(b,lp);
 }
 public void onCreate(Bundle state){
  super.onCreate(state);
  getWindow().addFlags(WindowManager.LayoutParams.FLAG_SHOW_WHEN_LOCKED|WindowManager.LayoutParams.FLAG_TURN_SCREEN_ON|WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON);
  LinearLayout box=new LinearLayout(this);box.setOrientation(LinearLayout.VERTICAL);box.setGravity(Gravity.CENTER);box.setBackgroundColor(Alarm.data(this).getInt("screen",0xff101317));
  TextClock clock=new TextClock(this);clock.setFormat12Hour("HH:mm");clock.setFormat24Hour("HH:mm");clock.setTextSize(58);clock.setTextColor(Alarm.data(this).getInt("led",0xff92f6ce));box.addView(clock);
  SharedPreferences p=Alarm.data(this);
  if(p.getInt("count",1)<p.getInt("rings",3))button(box,p.getInt("interval",5)+"分後に再度",true);
  button(box,"停止",false);setContentView(box);
  h.postDelayed(new Runnable(){public void run(){if(!Sound.playing)finish();else h.postDelayed(this,400);}},500);
 }
 public void onDestroy(){h.removeCallbacksAndMessages(null);super.onDestroy();}
}
