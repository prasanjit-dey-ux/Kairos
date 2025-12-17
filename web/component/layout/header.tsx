import { ArrowRight } from "lucide-react"
import { Button } from "../ui/button"
import { Pill } from "../ui/pill"
import clsx from "clsx"

type HeaderProps = {   
    title: string
    highlight: string
    description: string
    className?: string
}

export default function Header({title, description, highlight, className}: HeaderProps){
  return (
    <div className={clsx("pt-20 pb-10 md:pt-24 flex flex-col items-center border-x border-x-neutral-200 bg-blue-700", className)}>
    <Pill className="mb-4">
        Built on Solana · Privacy-first by design
    </Pill>
      <h1 className="md:text-6xl text-shadow-2xs text-shadow-neutral-800 font-serif text-center text-4xl font-medium md:leading-16  text-white tracking-tight max-w-5xl">
        {title}{" "}
        <br />
        <span className="  font-serif font-medium">{highlight}</span>
      </h1>
      <p className="text-neutral-200 uppercase md:text-base text-sm max-w-xl mt-8 text-center font-mono">
        {description}
      </p>
      <Button className="mt-8 flex justify-between items-center gap-2">
        Join Waitlist
      <ArrowRight
        size={20}
      />
      </Button>
      <div>
        <img src="/romeblue.png" />

      </div>


        
  </div>
  )
}