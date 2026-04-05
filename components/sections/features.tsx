import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { techStack } from '@/lib/constants'

export function Features() {
  return (
    <section className="border-t px-4 py-12 sm:px-6 md:py-24">
      <div className="mx-auto max-w-5xl space-y-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">강력한 기술 스택</h2>
          <p className="mt-4 text-lg text-muted-foreground">
            최신 기술과 베스트 프랙티스로 구성된 스타터킷
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {techStack.map(tech => (
            <Card key={tech.name}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <CardTitle className="text-lg">{tech.name}</CardTitle>
                  <div className={`rounded p-2 ${tech.color}`}>
                    <tech.icon className="h-4 w-4" />
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription>{tech.description}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
