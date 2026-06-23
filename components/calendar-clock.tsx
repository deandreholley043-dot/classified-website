"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar, Clock } from "lucide-react"

export function CalendarClock() {
  const [currentTime, setCurrentTime] = useState(new Date())

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date())
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: true,
    })
  }

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getDayOfWeek = (date: Date) => {
    return date.toLocaleDateString("en-US", { weekday: "short" })
  }

  const getMonth = (date: Date) => {
    return date.toLocaleDateString("en-US", { month: "short" })
  }

  return (
    <Card className="border-primary bg-gradient-to-br from-primary/5 to-background">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-lg">
          <Calendar className="h-5 w-5 text-primary" />
          Date & Time
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-6">
          {/* Calendar Display */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-background border-2 border-primary rounded-lg overflow-hidden shadow-sm">
              <div className="bg-primary text-primary-foreground text-center py-1 text-xs font-semibold">
                {getMonth(currentTime)}
              </div>
              <div className="flex flex-col items-center justify-center h-16">
                <div className="text-3xl font-bold text-foreground">{currentTime.getDate()}</div>
                <div className="text-xs text-muted-foreground">{getDayOfWeek(currentTime)}</div>
              </div>
            </div>
          </div>

          {/* Digital Clock Display */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <Clock className="h-4 w-4 text-primary" />
              <span className="text-sm text-muted-foreground">Local Time</span>
            </div>
            <div className="text-3xl font-mono font-bold text-foreground tabular-nums">{formatTime(currentTime)}</div>
            <div className="text-sm text-muted-foreground mt-1">{formatDate(currentTime)}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
