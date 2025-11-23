"use client"

import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import { useEffect, useState } from "react";

export default function DashboardPage() {
  const [user, setUser] = useState<any>(null)
  useEffect(() => {
    async function fetchUser() {
      try {
        const token = localStorage.getItem("bearer_token")

        const baseUrl = process.env.NEXT_PUBLIC_BETTER_AUTH_URL || "http://localhost:3001"
        const res = await fetch(`${baseUrl}/me`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        })

        if (res.ok) {
          const data = await res.json()
          setUser(data.user)
        } else {
          setUser(null)
          if (res.status === 401) {
            localStorage.removeItem("bearer_token")
          }
        }
      } catch (error) {
        console.error("Error fetching user:", error)
        setUser(null)
      }
    }
    fetchUser()
  }, [])

  return (
    <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
      {user ? (
        <p>{user}</p>
      ) : (
        <p>Please login</p>
      )}
    </div>
  );
}