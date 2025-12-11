import Link from 'next/link'
import { createClient } from '@/lib/supabase/server'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default async function DashboardPage() {
  const supabase = await createClient()
  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (!user) return null

  // Get user's skills count
  const { count: skillsCount } = await supabase
    .from('skills')
    .select('*', { count: 'exact', head: true })
    .eq('author_id', user.id)

  // Get recent skills
  const { data: recentSkills } = await supabase
    .from('skills')
    .select('*')
    .eq('author_id', user.id)
    .order('updated_at', { ascending: false })
    .limit(5)

  // Get user profile
  const { data: profile } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .single()

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Welcome back, {profile?.full_name || 'Developer'}!
        </h1>
        <p className="text-gray-600 mt-2">
          Here's what's happening with your skills today.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{skillsCount || 0}</CardTitle>
            <CardDescription>Total Skills</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              {recentSkills?.filter((s) => s.visibility === 'public').length || 0}
            </CardTitle>
            <CardDescription>Public Skills</CardDescription>
          </CardHeader>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">
              {recentSkills?.reduce((acc, s) => acc + s.download_count, 0) || 0}
            </CardTitle>
            <CardDescription>Total Downloads</CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Get started with these common tasks</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Link href="/skills/new">
              <Button className="w-full">Create New Skill</Button>
            </Link>
            <Link href="/skills">
              <Button variant="outline" className="w-full">
                View My Skills
              </Button>
            </Link>
            <Link href="/explore">
              <Button variant="outline" className="w-full">
                Explore Skills
              </Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Skills</CardTitle>
            <CardDescription>Your recently updated skills</CardDescription>
          </CardHeader>
          <CardContent>
            {recentSkills && recentSkills.length > 0 ? (
              <div className="space-y-3">
                {recentSkills.map((skill) => (
                  <Link
                    key={skill.id}
                    href={`/skills/${skill.id}`}
                    className="block p-3 bg-gray-50 hover:bg-gray-100 rounded-lg transition"
                  >
                    <div className="font-medium text-gray-900">{skill.name}</div>
                    <div className="text-sm text-gray-600">
                      {skill.summary?.substring(0, 60)}...
                    </div>
                    <div className="flex gap-2 mt-2">
                      <span className="text-xs px-2 py-1 bg-blue-100 text-blue-700 rounded">
                        {skill.visibility}
                      </span>
                      <span className="text-xs px-2 py-1 bg-gray-200 text-gray-700 rounded">
                        v{skill.version}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">
                No skills yet. Create your first skill to get started!
              </p>
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Getting Started</CardTitle>
          <CardDescription>
            New to SkillEnt? Here's how to create your first skill
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              1
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Define Your Skill</h4>
              <p className="text-sm text-gray-600">
                Choose a name, category, and describe what your skill does
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              2
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Configure Inputs</h4>
              <p className="text-sm text-gray-600">
                Set up the inputs your skill needs from users
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              3
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Write the Prompt</h4>
              <p className="text-sm text-gray-600">
                Create the instructions that guide Claude's behavior
              </p>
            </div>
          </div>
          <div className="flex gap-4">
            <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">
              4
            </div>
            <div>
              <h4 className="font-medium text-gray-900">Export & Share</h4>
              <p className="text-sm text-gray-600">
                Download your skill as a ZIP file and share it with others
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
