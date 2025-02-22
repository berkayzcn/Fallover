import messaging from "@react-native-firebase/messaging"
import { PermissionsAndroid, Platform } from "react-native"
import analytics from "@react-native-firebase/analytics"

export async function requestUserPermAndGetPushID() {
  const authStatus = await messaging().requestPermission()
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL

  if (enabled) {
    console.log("Authorization status:", authStatus)
    return GetFCMToken()
  }
  // todo: androidse bunu eklemek lazım diyor rnfirebase'de test etmek lazım.
  if (Platform.OS === "android")
    PermissionsAndroid.request(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS)
  return ""
}

export async function checkNotificationPermission() {
  const authStatus = await messaging().hasPermission()
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL

  return enabled
}

async function GetFCMToken() {
  await messaging().registerDeviceForRemoteMessages()
  const fcmtoken = await messaging().getToken()
  return fcmtoken
}

// kullanıcıları emailleri üzerinden subscribe edersek tüm cihazlarına bildirim gönderebiliriz.
export async function setSubscribeToTopic(topic) {
  const authStatus = await messaging().requestPermission()
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL

  if (enabled) {
    messaging()
      .subscribeToTopic(topic)
      .then(() => console.log("Subscribed to topic: ", topic))
    return true
  } else {
    return false
  }
}

// kullanıcıları emailleri üzerinden subscribe edersek tüm cihazlarına bildirim gönderebiliriz.
export async function setUnsubscribeToTopic(topic) {
  const authStatus = await messaging().requestPermission()
  const enabled =
    authStatus === messaging.AuthorizationStatus.AUTHORIZED ||
    authStatus === messaging.AuthorizationStatus.PROVISIONAL

  if (enabled) {
    messaging()
      .unsubscribeFromTopic(topic)
      .then(() => console.log("Unsubscribed to topic: ", topic))
  }
}

export const NotificationListener = (callback) => {
  // Assume a message-notification contains a "type" property in the data payload of the screen to open
  messaging().onNotificationOpenedApp((remoteMessage) => {
    console.log(
      "Notification caused app to open from background state:",
      remoteMessage.notification,
    )
  })
  // Check whether an initial notification is available
  messaging()
    .getInitialNotification()
    .then((remoteMessage) => {
      if (remoteMessage) {
        console.log("Notification caused app to open from quit state:", remoteMessage.notification)
      }
    })
  messaging().onMessage(async (remoteMessage) => {
    callback(remoteMessage)
  })
}

// firebaes analytics
/* export async function trackScreenView(screenName: any) {
  await analytics().logScreenView({
    screen_name: screenName,
    screen_class: screenName,
  })
}

export async function trackButtonPress(buttonName: any) {
  await analytics().logEvent(`btn_${buttonName}`, {
    name: buttonName,
  })
}

export async function trackLog(log: any, params = {}) {
  await analytics().logEvent(`log_${log}`, {
    ...params,
  })
} */
//// firebaes analytics