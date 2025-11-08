"use client";
import React, { useEffect, useRef } from "react";
import { usePathname, useRouter } from "next/navigation";
import axios from "axios";
import {
  API_PATH,
  LS_USERID,
  LS_USERNAME,
  LS_USERROLE,
  LS_USERTOKEN,
} from "../config";

const AuthContainer = ({ children }) => {
  const pathname = usePathname();
  const router = useRouter();
  const hasTrackedPageView = useRef(false); // Prevent duplicate tracking
  useEffect(() => {
    if (
      !["", "/", "/login", "/career", "/contact-requests", "/updates"].includes(
        pathname
      )
    ) {
      axios
        .post(API_PATH + "Auth.php", {
          userid: localStorage.getItem(LS_USERID),
          usertoken: localStorage.getItem(LS_USERTOKEN),
          userrole: localStorage.getItem(LS_USERROLE),
          action: "validateuser",
        })
        .then((r) => {
          if (r.data.status === "failed") {
            localStorage.clear();
            if (!localStorage.getItem(LS_USERID)) {
              router.push("/login");
            }
          }
        });
    }
  }, [pathname, router]);

  // capturing user activity data

  useEffect(() => {
    // Track page views
    if (!localStorage.getItem(LS_USERID)) return;
    if (hasTrackedPageView.current) return; // Prevent multiple logs

    hasTrackedPageView.current = true;

    axios
      .post(API_PATH + "ManageLogs.php", {
        action: "trackpageview",
        userid: localStorage.getItem(LS_USERID),
        usertoken: localStorage.getItem(LS_USERTOKEN),
        username: localStorage.getItem(LS_USERNAME),
        event: "page_view",
        page: pathname,
      })
      .catch((err) => console.error("Tracking Error:", err));
  }, [pathname]);

  useEffect(() => {
    if (!localStorage.getItem(LS_USERID)) return;

    // Track user clicks
    const handleClick = (event) => {
      const validTags = ["A", "BUTTON", "INPUT", "SELECT", "IMG"];

      // Check if the clicked element or its parent is one of the valid tags
      const target = event.target;
      if (
        !validTags.includes(target.tagName) &&
        !target.closest(validTags.join(","))
      )
        return;

      axios
        .post(API_PATH + "ManageLogs.php", {
          action: "trackclickevents",
          userid: localStorage.getItem(LS_USERID),
          usertoken: localStorage.getItem(LS_USERTOKEN),
          username: localStorage.getItem(LS_USERNAME),
          event: "click",
          page: pathname,
          element: event.target.outerHTML,
        })
        .catch((err) => console.error("Tracking Error:", err));
    };

    document.addEventListener("click", handleClick);
    return () => {
      document.removeEventListener("click", handleClick);
    };
  }, [pathname]);

  return <div>{children}</div>;
};

export default AuthContainer;
