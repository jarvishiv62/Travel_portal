"use client";
import axios from "axios";
import { useEffect, useState } from "react";
import { API_PATH, LS_USERID, LS_USERROLE, LS_USERTOKEN } from "../config";
import { usePathname } from "next/navigation";

export default function useLoginAuth() {
  const [loginstatus, setloginstatus] = useState("");
  const pathname = usePathname();

  useEffect(() => {
    axios
      .post(API_PATH + "Auth.php", {
        userid: localStorage.getItem(LS_USERID),
        usertoken: localStorage.getItem(LS_USERTOKEN),
        userrole: localStorage.getItem(LS_USERROLE),
        action: "validateuser",
      })
      .then((r) => {
        setloginstatus(r.data.status === "success" ? true : false);
      });
  }, [loginstatus, pathname]);

  return loginstatus;
}
