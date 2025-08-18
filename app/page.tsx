"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Check, X, Sparkles, Rocket, Zap, MessageCircle, Mail } from "lucide-react"

export default function WebsiteDreamerLanding() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    websiteIdea: "",
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    try {
      const res = await fetch("https://formspree.io/f/mrblvgww", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })

      if (res.ok) {
        setIsSubmitted(true)
        // Simulate WhatsApp/SMS notification
        const message = "✨ Your Dream site has been received and we'll get back to you in a short while ✌️☺️"
        console.log("Sending notification:", message)
      } else {
        console.error("Form submission failed")
      }
    } catch (error) {
      console.error("Form submission error:", error)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="max-w-md w-full text-center">
          <CardContent className="pt-6">
            <div className="mb-4">
              <Sparkles className="h-16 w-16 text-primary mx-auto mb-4" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Thank You!</h2>
            <p className="text-muted-foreground">
              ✨ Your Dream site has been received and we'll get back to you in a short while ✌️☺️
            </p>
            <Button onClick={() => setIsSubmitted(false)} className="mt-6" variant="outline">
              Submit Another Dream
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-muted/30 to-accent/10 py-20 px-4">
        <div className="absolute inset-0 bg-[url('/dreamy-tech-pattern.png')] opacity-5"></div>
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Website Dreamer
            </h1>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Tell Us Your Dream Website, We'll Bring It to Life.</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Type your craziest idea. Get a free preview. Upgrade anytime.
            </p>
          </div>

          <Card className="max-w-md mx-auto shadow-xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-primary" />
                Share Your Dream
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input
                    id="phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleInputChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="websiteIdea">Website Idea</Label>
                  <Textarea
                    id="websiteIdea"
                    name="websiteIdea"
                    value={formData.websiteIdea}
                    onChange={handleInputChange}
                    placeholder="Describe your dream website..."
                    required
                    className="mt-1 min-h-[100px]"
                  />
                </div>
                <Button type="submit" className="w-full text-lg py-6">
                  Submit Your Dream
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">How It Works</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Sparkles className="h-12 w-12 text-primary mx-auto" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Step 1: Share your idea</h3>
                <p className="text-muted-foreground">
                  Tell us about your dream website. No idea is too crazy or too simple.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Zap className="h-12 w-12 text-accent mx-auto" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Step 2: Get your free preview instantly</h3>
                <p className="text-muted-foreground">
                  We'll create a preview of your website within hours, completely free.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center hover:shadow-lg transition-shadow">
              <CardContent className="pt-6">
                <div className="mb-4">
                  <Rocket className="h-12 w-12 text-primary mx-auto" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Step 3: Upgrade to your professional site</h3>
                <p className="text-muted-foreground">
                  Love what you see? Choose a plan and we'll make it live and professional.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">Choose Your Plan</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {/* Free Preview */}
            <Card className="relative">
              <CardHeader>
                <CardTitle className="text-center">Free Preview</CardTitle>
                <CardDescription className="text-center">
                  <span className="text-3xl font-bold">₦0</span>
                </CardDescription>
                <p className="text-sm text-destructive text-center font-medium">Valid for 14 days only</p>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Subdomain only</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Custom domain</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Mobile responsive</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">SEO optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">E-commerce ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">24/7 support</span>
                </div>
              </CardContent>
            </Card>

            {/* Starter */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Starter</CardTitle>
                <CardDescription className="text-center">
                  <span className="text-3xl font-bold">₦30,000</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Subdomain only</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Custom domain</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Mobile responsive</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">SEO optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">E-commerce ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">24/7 support</span>
                </div>
              </CardContent>
            </Card>

            {/* Pro */}
            <Card className="relative border-primary shadow-lg">
              <Badge className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-primary">Most Popular</Badge>
              <CardHeader>
                <CardTitle className="text-center">Pro</CardTitle>
                <CardDescription className="text-center">
                  <span className="text-3xl font-bold">₦80,000</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Subdomain only</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Custom domain</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Mobile responsive</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">SEO optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">E-commerce ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">24/7 support</span>
                </div>
              </CardContent>
            </Card>

            {/* Premium */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Premium</CardTitle>
                <CardDescription className="text-center">
                  <span className="text-3xl font-bold">₦150,000 + </span>
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2">
                  <X className="h-4 w-4 text-red-500" />
                  <span className="text-sm">Subdomain only</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Custom domain</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">Mobile responsive</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">SEO optimization</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">E-commerce ready</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-green-500" />
                  <span className="text-sm">24/7 support</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call-to-Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-primary/10 to-accent/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Your dream deserves more than a preview.</h2>
          <p className="text-xl text-muted-foreground mb-8">
            Ready to turn your vision into reality? Let's build something amazing together.
          </p>
          <Button><a href="#" size="lg" className="text-lg px-8 py-6">
            Start Building Now
          </a></Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card py-12 px-4 border-t">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-4 md:mb-0">
              <h3 className="text-xl font-bold text-primary">Netville</h3>
              <p className="text-sm text-muted-foreground">Powered by Nexel</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                <MessageCircle className="h-4 w-4" />
                WhatsApp
              </Button>
              <Button variant="outline" size="sm" className="flex items-center gap-2 bg-transparent">
                <Mail className="h-4 w-4" />
                Email Contact
              </Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
