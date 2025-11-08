"use client";
import { useState, useRef, useCallback } from "react";
import axios from "axios";
import { API_PATH, LS_USERID, LS_USERTOKEN } from "../config";

export function usePushNotificationSubscription() {
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [loading, setLoading] = useState(false);

  // Prevent multiple "already subscribed" alerts
  const hasAlertedRef = useRef(false);

  // This function is stable across renders
  const registerAndSubscribe = useCallback(async () => {
    try {
      const registration = await navigator.serviceWorker.register("/sw.js", {
        scope: "/",
      });
      console.log("✅ Service Worker registered:", registration);

      // Check existing subscription
      const existingSubscription =
        await registration.pushManager.getSubscription();
      if (existingSubscription) {
        console.log("ℹ️ Already subscribed:", existingSubscription);
        setIsSubscribed(true);

        if (!hasAlertedRef.current) {
          // alert("You are already subscribed to push notifications.");
          hasAlertedRef.current = true;
        }

        return;
      }

      // Make sure VAPID key is available
      if (!process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY) {
        alert("VAPID public key is missing.");
        return;
      }

      setLoading(true);

      // Subscribe
      const newSubscription = await registration.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(
          process.env.NEXT_PUBLIC_VAPID_PUBLIC_KEY
        ),
      });

      console.log("✅ New Push Subscription:", newSubscription);

      // Send to server
      const res = await axios.post(API_PATH + "ManagePushNotification.php", {
        action: "subscribetopushnotification",
        userid: localStorage.getItem(LS_USERID),
        usertoken: localStorage.getItem(LS_USERTOKEN),
        subscription: newSubscription,
      });

      if (res.data.status === "success") {
        setIsSubscribed(true);
        alert("Subscribed to push notifications!");
      } else {
        alert("Server error: Could not subscribe.");
      }
    } catch (err) {
      console.error("❌ Error during subscription:", err);
      alert("Failed to subscribe.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { isSubscribed, loading, registerAndSubscribe };
}

// Utility function
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");

  const rawData = window.atob(base64);
  return Uint8Array.from([...rawData].map((char) => char.charCodeAt(0)));
}
