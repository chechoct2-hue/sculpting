import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { GradientText } from '@/components/ui/GradientText'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-cream text-center px-4">
      <h2 className="font-syne font-extrabold text-[120px] leading-none mb-4 tracking-tighter">
        <GradientText>404</GradientText>
      </h2>
      <p className="font-dm text-ink-soft text-lg mb-8 max-w-md mx-auto">
        Parece que esta página se perdió en la impresión 3D. No te preocupes, volvamos a la base.
      </p>
      <Link href="/">
        <Button variant="primary">Volver al inicio</Button>
      </Link>
    </div>
  )
}
