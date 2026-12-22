package jp.hg3bj.retroclock;
import android.app.*;
import android.content.*;
import android.os.*;
import java.util.*;
public class Alarm extends BroadcastReceiver {
 static final String FIRE="jp.hg3bj.retroclock.FIRE", STOP="stop", LATER="later", CHANNEL="clock_v1";
 static final int FLAGS=PendingIntent.FLAG_IMMUTABLE|PendingIntent.FLAG_UPDATE_CURRENT;
 static SharedPreferences data(Context c){return c.createDeviceProtectedStorageContext().getSharedPreferences("clock",0);}
 static AlarmManager manager(Context c){return c.getSystemService(AlarmManager.class);}
 static boolean allowed(Context c){return Build.VERSION.SDK_INT<31||manager(c).canScheduleExactAlarms();}
 static PendingIntent action(Context c,String a){
  return PendingIntent.getBroadcast(c,0,new Intent(c,Alarm.class).setAction(a),FLAGS);
 }
 static void channel(Context c){
  NotificationChannel n=new NotificationChannel(CHANNEL,"目覚まし",NotificationManager.IMPORTANCE_HIGH);
  n.setSound(null,null);n.setLockscreenVisibility(Notification.VISIBILITY_PUBLIC);
  c.getSystemService(NotificationManager.class).createNotificationChannel(n);
 }
 static long next(String time,long now){
  Calendar cal=Calendar.getInstance();cal.setTimeInMillis(now);
  cal.set(Calendar.HOUR_OF_DAY,Integer.parseInt(time.substring(0,2)));
  cal.set(Calendar.MINUTE,Integer.parseInt(time.substring(3,5)));
  cal.set(Calendar.SECOND,0);cal.set(Calendar.MILLISECOND,0);
  if(cal.getTimeInMillis()<=now)cal.add(Calendar.DAY_OF_MONTH,1);
  return cal.getTimeInMillis();
 }
 static synchronized boolean schedule(Context c){
  SharedPreferences p=data(c);AlarmManager am=manager(c);
  if(!p.getBoolean("on",false)){am.cancel(action(c,FIRE));p.edit().remove("due").commit();return true;}
  if(!allowed(c))return false;
  long now=System.currentTimeMillis(),when=p.getLong("later",0);
  if(when<=now){when=next(p.getString("at","07:00"),now);p.edit().remove("later").commit();}
  try{
   am.setAlarmClock(new AlarmManager.AlarmClockInfo(when,PendingIntent.getActivity(c,0,new Intent(c,Main.class),FLAGS)),action(c,FIRE));
   p.edit().putLong("due",when).commit();return true;
  }catch(SecurityException ex){return false;}
 }
 static void finish(Context c,boolean more){
  SharedPreferences p=data(c);
  if(more&&p.getBoolean("on",false)&&p.getInt("count",1)<p.getInt("rings",3)){
   p.edit().putLong("later",System.currentTimeMillis()+60000L*p.getInt("interval",5)).commit();
   if(!schedule(c))android.widget.Toast.makeText(c,"スヌーズの予約ができませんでした",1).show();
  }
  c.stopService(new Intent(c,Sound.class));
 }
 @Override public void onReceive(Context c,Intent intent){
  String a=intent.getAction();SharedPreferences p=data(c);
  if(STOP.equals(a)||LATER.equals(a)){finish(c,LATER.equals(a));return;}
  if(!FIRE.equals(a)){schedule(c);return;}
  if(!p.getBoolean("on",false))return;
  int n=p.getLong("later",0)>0?p.getInt("count",1)+1:1;
  p.edit().putInt("count",n).remove("later").commit();
  schedule(c);
  c.startForegroundService(new Intent(c,Sound.class));
 }
}
