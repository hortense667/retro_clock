'use strict';
const platform={
 async display(v){ClockDevice.display(v);return v},
 battery(fn){function update(){let n=ClockDevice.battery();if(n>=0&&n<=100)fn(n,ClockDevice.plugged())}update();setInterval(update,30000)},
 silence(){ClockDevice.quiet()}
};
