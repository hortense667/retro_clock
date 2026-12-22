package jp.hg3bj.retroclock;
import android.app.*;
import android.content.*;
import android.media.*;
import android.os.*;
import android.net.Uri;
public class Sound extends Service {
 static volatile boolean playing;
 MediaPlayer player;
 Handler h=new Handler(Looper.getMainLooper());
 public IBinder onBind(Intent i){return null;}
 static MediaPlayer make(Context c,int tone,int volume,boolean loop)throws Exception{
  MediaPlayer m=new MediaPlayer();
  m.setWakeMode(c,PowerManager.PARTIAL_WAKE_LOCK);
  m.setAudioAttributes(new AudioAttributes.Builder().setUsage(AudioAttributes.USAGE_ALARM).setContentType(AudioAttributes.CONTENT_TYPE_MUSIC).build());
  m.setDataSource(c,Uri.parse("android.resource://"+c.getPackageName()+"/raw/tone"+tone));
  m.setLooping(loop);m.setVolume(volume/100f,volume/100f);m.prepare();return m;
 }
 public int onStartCommand(Intent i,int flags,int id){
  SharedPreferences p=Alarm.data(this);
  int n=p.getInt("count",1),max=p.getInt("rings",3);
  Alarm.channel(this);
  PendingIntent show=PendingIntent.getActivity(this,12,new Intent(this,Ring.class).addFlags(Intent.FLAG_ACTIVITY_NEW_TASK),Alarm.FLAGS);
  Notification.Builder b=new Notification.Builder(this,Alarm.CHANNEL).setSmallIcon(R.drawable.icon)
   .setCategory(Notification.CATEGORY_ALARM).setContentTitle("Retro Clock 100　目覚まし")
   .setContentText("アラーム "+n+" / "+max).setVisibility(Notification.VISIBILITY_PUBLIC)
   .setOngoing(true).setContentIntent(show).setFullScreenIntent(show,true);
  if(Build.VERSION.SDK_INT>=31)b.setForegroundServiceBehavior(Notification.FOREGROUND_SERVICE_IMMEDIATE);
  if(n<max)b.addAction(0,p.getInt("interval",5)+"分後に再度",Alarm.action(this,Alarm.LATER));
  b.addAction(0,"停止",Alarm.action(this,Alarm.STOP));
  playing=true;
  startForeground(73,b.build());
  if(player!=null)player.release();
  try{player=make(this,(p.getInt("tone",0)+(p.getBoolean("rotate",true)?n-1:0))%8,p.getInt("vol",55),true);player.start();}
  catch(Exception ex){android.util.Log.e("RetroClock","alarm audio",ex);}
  h.removeCallbacksAndMessages(null);h.postDelayed(()->stopSelf(),600000L);
  return START_NOT_STICKY;
 }
 public void onDestroy(){playing=false;h.removeCallbacksAndMessages(null);if(player!=null)player.release();stopForeground(true);super.onDestroy();}
}
