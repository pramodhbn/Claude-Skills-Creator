import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Plus, Settings } from 'lucide-react'

export default async function SkillsPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  // Get all user's skills
  const { data: skills } = await supabase
    .from('skills')
    .select('*')
    .eq('author_id', user.id)
    .order('updated_at', { ascending: false })

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">My Skills</h1>
          <p className="text-gray-600 mt-2">
            Manage and organize your Claude Skills
          </p>
        </div>
        <Link href="/skills/new">
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Create Skill
          </Button>
        </Link>
      </div>

      {skills && skills.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill) => (
            <Card
              key={skill.id}
              className="bg-white border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-200"
            >
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start gap-3">
                  <CardTitle className="text-lg font-semibold text-gray-900 line-clamp-1 flex-1">
                    {skill.name}
                  </CardTitle>
                  <div className="flex flex-col gap-1.5 shrink-0">
                    <Badge
                      variant="outline"
                      className="text-xs font-medium"
                    >
                      {skill.status || 'draft'}
                    </Badge>
                    <Badge
                      variant="outline"
                      className="text-xs font-medium"
                    >
                      {skill.visibility}
                    </Badge>
                  </div>
                </div>
                <CardDescription className="text-sm text-gray-600 line-clamp-2 leading-relaxed mt-2">
                  {skill.summary || 'No summary provided'}
                </CardDescription>
              </CardHeader>

              <CardContent>
                <div className="space-y-4">
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {skill.tags?.slice(0, 3).map((tag: string) => (
                      <Badge
                        key={tag}
                        variant="outline"
                        className="text-xs"
                      >
                        {tag}
                      </Badge>
                    ))}
                    {skill.tags && skill.tags.length > 3 && (
                      <Badge variant="outline" className="text-xs">
                        +{skill.tags.length - 3}
                      </Badge>
                    )}
                  </div>

                  {/* Stats */}
                  <div className="flex justify-between items-center text-sm text-gray-600">
                    <span>v{skill.version}</span>
                    <span>{skill.download_count} downloads</span>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2 pt-2">
                    <div className="flex gap-2">
                      <Link href={`/skills/${skill.id}`} className="flex-1">
                        <Button
                          variant="outline"
                          className="w-full"
                          size="sm"
                        >
                          Edit
                        </Button>
                      </Link>
                      <Link href={`/s/${skill.slug}`} className="flex-1">
                        <Button
                          variant="outline"
                          className="w-full"
                          size="sm"
                        >
                          View
                        </Button>
                      </Link>
                    </div>
                    <Link href={`/skills/${skill.id}/manage`} className="block">
                      <Button className="w-full bg-gray-900 hover:bg-gray-800">
                        <Settings className="w-4 h-4 mr-2" />
                        Manage
                      </Button>
                    </Link>
                    <Link href={`/skills/${skill.id}/coupons`} className="block">
                      <Button variant="outline" className="w-full text-sm">
                        Coupons
                      </Button>
                    </Link>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-16 text-center">
          <div className="space-y-4">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto">
              <Plus className="w-8 h-8 text-gray-400" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-900">
                No skills yet
              </h3>
              <p className="text-gray-600 mt-2">
                Get started by creating your first Claude Skill
              </p>
            </div>
            <Link href="/skills/new">
              <Button className="bg-gray-900 hover:bg-gray-800">
                Create Your First Skill
              </Button>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
