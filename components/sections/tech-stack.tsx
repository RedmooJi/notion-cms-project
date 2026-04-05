import { Badge } from '@/components/ui/badge'
import { techStack } from '@/lib/constants'

export function TechStack() {
  return (
    <section className="border-t bg-muted/50 px-4 py-8 sm:px-6 md:py-12">
      <div className="mx-auto max-w-5xl">
        <h3 className="text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
          기술 스택
        </h3>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
          {techStack.map(tech => (
            <Badge key={tech.name} variant="secondary" className="px-3 py-1">
              {tech.name}
            </Badge>
          ))}
        </div>
      </div>
    </section>
  )
}
