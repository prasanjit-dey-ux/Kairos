"use client"

import { Container } from "@/component/ui/container"
import Header from "@/component/layout/header"


export default function Home() {
  return (
    <div className="bg-blue-700 h-screen">
      <Container>
        <Header 
          title="Trade the truth Keep"
          highlight=" Your Edge Private."
          description="A private, leveraged prediction market where rewards scale with how close you are to reality."
        />

      </Container>

    </div>
  )
}
