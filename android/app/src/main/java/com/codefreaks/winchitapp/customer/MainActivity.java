// package com.codefreaks.winchitapp.customer;
// // package com.codefreaks.winchit;
// import com.facebook.react.ReactActivity;
// import androidx.annotation.NonNull;
// import android.os.Bundle;
// import android.content.Intent;
// public class MainActivity extends ReactActivity {

//   /**
//    * Returns the name of the main component registered from JavaScript. This is used to schedule
//    * rendering of the component.
//    */
//    @Override
//   protected void onCreate(Bundle savedInstanceState) {
//     super.onCreate(null);
//     // if(android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.R) {
//     //   Intent intent = getIntent();
//     //   if (intent != null) {
//     //     if(intent.hasExtra("pushNotification")) {

//     //       intent.putExtras(intent.getBundleExtra("pushNotification"));
//     //     }
//     //   }
//     // }
//   }
//   @Override
//   protected String getMainComponentName() {
//     return "customerApp";
//   }


// }
package com.codefreaks.winchitapp.customer;

import com.facebook.react.ReactActivity;
import androidx.annotation.NonNull;

import android.app.PendingIntent;
import android.content.Intent;
import android.os.Bundle;
// import org.devio.rn.splashscreen.SplashScreen;

public class MainActivity extends ReactActivity {

   @Override
  protected void onCreate(Bundle savedInstanceState) {
    //  SplashScreen.hide(this); // to enable just change method to show
       super.onCreate(null);
      //  PendingIntent.getActivity(getApplicationContext(), 0, getIntent(), PendingIntent.FLAG_IMMUTABLE);
  }
  @Override
  protected String getMainComponentName() {
    return "customerApp";
  }
  @Override
    public void onRequestPermissionsResult(int requestCode, @NonNull String[] permissions, @NonNull int[] grantResults) {
        super.onRequestPermissionsResult(requestCode, permissions, grantResults);
        // switch (requestCode) {
        //     case RNCallKeepModule.REQUEST_READ_PHONE_STATE:
        //         RNCallKeepModule.onRequestPermissionsResult(requestCode, permissions, grantResults);
        //         break;
        // }
    }

}
