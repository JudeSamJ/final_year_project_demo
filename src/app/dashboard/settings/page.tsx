import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

export default function SettingsPage() {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>Manage your application settings here.</CardDescription>
            </CardHeader>
            <CardContent>
                <p>Settings content will go here.</p>
            </CardContent>
        </Card>
    )
}
