"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Heart,
  Users,
  Stethoscope,
  Baby,
  Home,
  UserCheck,
  Star,
  Truck,
  Instagram,
  Menu,
  X,
} from "lucide-react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"

export default function HomePage() {
  const [currentText, setCurrentText] = useState(0)
  const [isVisible, setIsVisible] = useState(true)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const animatedTexts = ["Une équipe attentive à vos besoins", "Transport sanitaire sur toutes les distances"]

  useEffect(() => {
    const interval = setInterval(() => {
      setIsVisible(false)
      setTimeout(() => {
        setCurrentText((prev) => (prev + 1) % animatedTexts.length)
        setIsVisible(true)
      }, 500)
    }, 4000)

    return () => clearInterval(interval)
  }, [])

  const services = [
    {
      icon: <Users className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Transport simple",
      description: "Rendez-vous médicaux ponctuels ou récurrents. Notre équipe assure un transport rapide et sécurisé.",
    },
    {
      icon: <Stethoscope className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Transport médicalisé",
      description:
        "Transport sur prescription ou en urgence. Véhicules équipés, infirmiers 24h/24, GPS, civières normes européennes.",
    },
    {
      icon: <Heart className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Transport décès",
      description:
        "Accompagnement administratif et logistique jusqu'à l'inhumation. Soutien humain dans un moment difficile.",
    },
    {
      icon: <Baby className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Transport par couveuse",
      description:
        "Ambulances de classe A pour le transport de nouveau-nés. Incubateurs, environnement adapté, personnel formé.",
    },
    {
      icon: <Home className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Médecin à domicile",
      description: "Interventions d'urgence à domicile. Médecins urgentistes expérimentés.",
    },
    {
      icon: <UserCheck className="h-6 w-6 md:h-8 md:w-8 text-red-600" />,
      title: "Infirmière à domicile",
      description:
        "Soins infirmiers, assistance, hospitalisation à domicile. Maintien de la qualité de vie à domicile.",
    },
  ]

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Bouton d'urgence flottant */}
      <a
        href="tel:0667252555"
        className="fixed bottom-6 right-6 bg-red-700 hover:bg-red-800 text-white rounded-full p-4 shadow-lg z-50 flex items-center justify-center animate-pulse"
        aria-label="Appel d'urgence"
      >
        <Phone className="h-8 w-8 md:h-10 md:w-10" />
        <span className="sr-only">Appel d'urgence</span>
      </a>

      {/* Header responsive */}
      <header className="bg-white shadow-lg py-2 md:py-4 px-4 sticky top-0 z-50">
        <div className="container mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-2 md:gap-4">
            {/* Logo et nom */}
            <div className="flex items-center justify-between w-full lg:w-auto">
              <div className="flex items-center gap-2">
                <Truck className="h-6 w-6 md:h-8 md:w-8 text-red-600" />
                <div>
                  <h1 className="text-lg md:text-xl lg:text-2xl font-bold leading-tight">
                    <span className="text-red-600">AMBULANCE</span>
                    <br />
                    <span className="text-blue-600">DAR BOUAZZA</span>
                  </h1>
                </div>
              </div>

              {/* Menu hamburger pour mobile */}
              <button className="lg:hidden p-2" onClick={toggleMobileMenu} aria-label="Toggle menu">
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>

            {/* Contact info - Desktop */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-6">
              <div className="flex items-center gap-2">
                <Phone className="h-4 w-4 md:h-5 md:w-5 text-red-600" />
                <div>
                  <p className="text-xs md:text-sm text-gray-600">Téléphone:</p>
                  <p className="font-bold text-sm md:text-base text-blue-600">0667252555</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 md:h-5 md:w-5 text-red-600" />
                <div>
                  <p className="text-xs md:text-sm text-gray-600">Email:</p>
                  <p className="font-bold text-sm md:text-base text-blue-600 break-all">
                    sosambulancedarbouazza@gmail.com
                  </p>
                </div>
              </div>

              <Button
                className="bg-pink-500 hover:bg-pink-600 text-white px-4 md:px-6 py-2 rounded-full text-sm md:text-base"
                onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
              >
                Contactez-Nous
              </Button>
            </div>

            {/* Contact info - Mobile */}
            <div className="lg:hidden w-full">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2 sm:gap-4 text-center">
                <div className="flex items-center gap-2">
                  <Phone className="h-4 w-4 text-red-600" />
                  <span className="font-bold text-blue-600">0667252555</span>
                </div>
                <Button
                  className="bg-pink-500 hover:bg-pink-600 text-white px-4 py-1 rounded-full text-sm"
                  onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
                >
                  Contact
                </Button>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation responsive */}
      <nav className="bg-gray-100 shadow-sm">
        <div className="container mx-auto px-4">
          {/* Desktop Navigation */}
          <div className="hidden md:flex justify-center space-x-6 lg:space-x-8 py-4">
            <Link href="#accueil" className="text-gray-700 hover:text-red-600 font-medium text-sm lg:text-base">
              Accueil
            </Link>
            <Link href="#apropos" className="text-gray-700 hover:text-red-600 font-medium text-sm lg:text-base">
              À propos
            </Link>
            <Link href="#services" className="text-gray-700 hover:text-red-600 font-medium text-sm lg:text-base">
              Nos services
            </Link>
            <Link href="#galerie" className="text-gray-700 hover:text-red-600 font-medium text-sm lg:text-base">
              Galerie
            </Link>
            <Link href="#contact" className="text-gray-700 hover:text-red-600 font-medium text-sm lg:text-base">
              Contact
            </Link>
          </div>

          {/* Mobile Navigation */}
          <div className="md:hidden">
            <div className="flex justify-center py-2">
              <button onClick={toggleMobileMenu} className="flex items-center gap-2 text-gray-700 font-medium">
                <Menu className="h-5 w-5" />
                Menu
              </button>
            </div>

            {mobileMenuOpen && (
              <div className="pb-4">
                <div className="flex flex-col space-y-2">
                  <Link
                    href="#accueil"
                    className="text-gray-700 hover:text-red-600 font-medium py-2 px-4 text-center"
                    onClick={closeMobileMenu}
                  >
                    Accueil
                  </Link>
                  <Link
                    href="#apropos"
                    className="text-gray-700 hover:text-red-600 font-medium py-2 px-4 text-center"
                    onClick={closeMobileMenu}
                  >
                    À propos
                  </Link>
                  <Link
                    href="#services"
                    className="text-gray-700 hover:text-red-600 font-medium py-2 px-4 text-center"
                    onClick={closeMobileMenu}
                  >
                    Nos services
                  </Link>
                  <Link
                    href="#galerie"
                    className="text-gray-700 hover:text-red-600 font-medium py-2 px-4 text-center"
                    onClick={closeMobileMenu}
                  >
                    Galerie
                  </Link>
                  <Link
                    href="#contact"
                    className="text-gray-700 hover:text-red-600 font-medium py-2 px-4 text-center"
                    onClick={closeMobileMenu}
                  >
                    Contact
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section responsive */}
      <section id="accueil" className="relative h-screen flex items-center justify-center">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/background-6jKvx9EZYCBP8ru9AQcwwHwsWRHPd9.jpeg"
            alt="Intérieur ambulance moderne avec éclairage LED"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/70"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl">
          <div className="mb-6 md:mb-8">
            <h2
              className={`text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold mb-4 md:mb-6 transition-opacity duration-500 drop-shadow-lg leading-tight ${isVisible ? "opacity-100" : "opacity-0"}`}
            >
              {animatedTexts[currentText]}
            </h2>
          </div>

          <Button
            size="lg"
            className="bg-red-600 hover:bg-red-700 text-white px-6 md:px-8 py-3 md:py-4 text-base md:text-lg shadow-xl"
            onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
          >
            Contactez-nous
          </Button>
        </div>
      </section>

      {/* Section À propos responsive */}
      <section id="apropos" className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="mb-6 md:mb-8">
              <Image
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apropos-Tf5HjjYWGYG17lj2ixpMVPjrq9ir2a.jpeg"
                alt="Intérieur ambulance équipée"
                width={800}
                height={400}
                className="w-full h-48 sm:h-64 md:h-96 object-cover rounded-lg shadow-lg"
              />
            </div>

            <div className="text-center">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4 md:mb-6 leading-tight">
                UNE ÉQUIPE DE PROFESSIONNELS À VOTRE SERVICE 24H/7J
              </h2>

              <div className="text-base md:text-lg text-gray-700 leading-relaxed space-y-3 md:space-y-4 max-w-4xl mx-auto">
                <p>
                  Pour tous vos transports en ambulance à Casablanca dar bouazza : consultations, urgences,
                  maternité, transport de corps.
                </p>
                <p>
                  Notre parc est composé de véhicules récents, climatisés et conformes aux normes de sécurité. Ils sont
                  aménagés pour garantir le confort du patient.
                </p>
                <p className="font-semibold text-red-600">
                  Notre équipe veille à un transport médicalisé sécurisé et humain.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Services responsive */}
      <section id="services" className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12">
            Nos Services
          </h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 lg:gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader className="text-center pb-3 md:pb-4">
                  <div className="flex justify-center mb-3 md:mb-4">{service.icon}</div>
                  <CardTitle className="text-lg md:text-xl text-gray-800">{service.title}</CardTitle>
                </CardHeader>
                <CardContent className="pt-0">
                  <CardDescription className="text-gray-600 text-center text-sm md:text-base">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}

            {/* Service supplémentaire */}
            <Card className="hover:shadow-lg transition-shadow">
              <CardHeader className="text-center pb-3 md:pb-4">
                <div className="flex justify-center mb-3 md:mb-4">
                  <Shield className="h-6 w-6 md:h-8 md:w-8 text-red-600" />
                </div>
                <CardTitle className="text-lg md:text-xl text-gray-800">Équipe médicale à domicile</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <CardDescription className="text-gray-600 text-center text-sm md:text-base">
                  Infirmiers hautement qualifiés, matériel moderne, suivi par téléphone par une équipe formée. Tarifs
                  équivalents à ceux en cabinet libéral.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Section Galerie responsive */}
      <section id="galerie" className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-3 md:mb-4">
            Notre Flotte
          </h2>
          <p className="text-center text-gray-600 mb-8 md:mb-12 max-w-2xl mx-auto text-sm md:text-base">
            Découvrez nos ambulances modernes et notre équipement médical de pointe
          </p>

          {/* Grille responsive */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6 max-w-6xl mx-auto mb-12 md:mb-16">
            {/* Images de la galerie */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo1-VmgYGgd8M6mnJ5c7ureKdfwWgcovCm.jpeg"
                alt="Flotte d'ambulances devant la maternité"
                className="w-full h-40 sm:h-48 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg text-gray-800 mb-1 md:mb-2">Notre flotte moderne</h3>
                <p className="text-gray-600 text-xs md:text-sm">Ambulances récentes devant la maternité</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo3-RfLsxOwDqH8n0zHIQ9tA3nJiYtq2l9.jpeg"
                alt="Ambulance devant hôpital avec services"
                className="w-full h-40 sm:h-48 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg text-gray-800 mb-1 md:mb-2">Services hospitaliers</h3>
                <p className="text-gray-600 text-xs md:text-sm">Partenariat avec les établissements de santé</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo2-LCM4BX6Kt260Dr6Tt9wzVpKyUtAppy.jpeg"
                alt="Ambulance avec étoile de vie"
                className="w-full h-40 sm:h-48 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg text-gray-800 mb-1 md:mb-2">Intervention d'urgence</h3>
                <p className="text-gray-600 text-xs md:text-sm">Réponse rapide 24h/7j</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/apropos-Tf5HjjYWGYG17lj2ixpMVPjrq9ir2a.jpeg"
                alt="Intérieur ambulance équipée"
                className="w-full h-40 sm:h-48 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg text-gray-800 mb-1 md:mb-2">Équipement médical</h3>
                <p className="text-gray-600 text-xs md:text-sm">Matériel aux normes européennes</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/background-6jKvx9EZYCBP8ru9AQcwwHwsWRHPd9.jpeg"
                alt="Intérieur ambulance éclairage LED"
                className="w-full h-40 sm:h-48 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg text-gray-800 mb-1 md:mb-2">Technologie de pointe</h3>
                <p className="text-gray-600 text-xs md:text-sm">Éclairage LED et équipement moderne</p>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/photo4-eNVQbWEth0HAcS5AllZIRQITgXA5H5.jpeg"
                alt="Équipement médical complet"
                className="w-full h-40 sm:h-48 object-cover"
              />
              <div className="p-3 md:p-4">
                <h3 className="font-bold text-base md:text-lg text-gray-800 mb-1 md:mb-2">Matériel de secours</h3>
                <p className="text-gray-600 text-xs md:text-sm">Organisation professionnelle du matériel</p>
              </div>
            </div>
          </div>

          {/* Points forts responsive */}
          <div className="grid sm:grid-cols-3 gap-6 md:gap-8 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="bg-red-600 text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Star className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">Équipement moderne</h3>
              <p className="text-gray-600 text-sm md:text-base">Ambulances équipées selon les normes européennes</p>
            </div>

            <div className="text-center">
              <div className="bg-red-600 text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Clock className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">Service 24h/7j</h3>
              <p className="text-gray-600 text-sm md:text-base">Disponibilité permanente pour vos urgences</p>
            </div>

            <div className="text-center">
              <div className="bg-red-600 text-white rounded-full w-12 h-12 md:w-16 md:h-16 flex items-center justify-center mx-auto mb-3 md:mb-4">
                <Shield className="h-6 w-6 md:h-8 md:w-8" />
              </div>
              <h3 className="text-lg md:text-xl font-bold text-gray-800 mb-1 md:mb-2">Personnel qualifié</h3>
              <p className="text-gray-600 text-sm md:text-base">Équipe médicale expérimentée et formée</p>
            </div>
          </div>
        </div>
      </section>

      {/* Section Contact responsive */}
      <section id="contact" className="py-12 md:py-16 bg-white">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center text-gray-800 mb-8 md:mb-12">
            Contactez-nous
          </h2>

          <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6 md:gap-8">
            {/* Formulaire */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg md:text-xl">Envoyez-nous un message</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <label htmlFor="nom" className="block text-sm font-medium text-gray-700 mb-1">
                    Nom
                  </label>
                  <Input id="nom" placeholder="Votre nom" />
                </div>
                <div>
                  <label htmlFor="telephone" className="block text-sm font-medium text-gray-700 mb-1">
                    Téléphone
                  </label>
                  <Input id="telephone" placeholder="Votre numéro de téléphone" />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-1">
                    Message
                  </label>
                  <Textarea id="message" placeholder="Votre message" rows={4} />
                </div>
                <Button className="w-full bg-red-600 hover:bg-red-700">Envoyer le message</Button>
              </CardContent>
            </Card>

            {/* Coordonnées */}
            <div className="space-y-4 md:space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg md:text-xl">
                    <Phone className="h-5 w-5 text-red-600 mr-2" />
                    Téléphone d'urgence
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xl md:text-2xl font-bold text-red-600">0667252555</p>
                  <p className="text-gray-600 text-sm md:text-base">Disponible 24h/24 - 7j/7</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg md:text-xl">
                    <Mail className="h-5 w-5 text-red-600 mr-2" />
                    Email
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base md:text-lg break-all">sosambulancedarbouazza@gmail.com</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg md:text-xl">
                    <Clock className="h-5 w-5 text-red-600 mr-2" />
                    Horaires
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base md:text-lg font-semibold">24h/24 - 7j/7</p>
                  <p className="text-gray-600 text-sm md:text-base">Service d'urgence permanent</p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center text-lg md:text-xl">
                    <MapPin className="h-5 w-5 text-red-600 mr-2" />
                    Zone de couverture
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-base md:text-lg">Dar bouazza . Sidi rehal . Had soualme . Casablanca . Bouskoura</p>
                  <p className="text-gray-600 text-sm md:text-base">Transport sur toutes les distances</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer avec liens sociaux */}
      <footer className="bg-gray-800 text-white py-6 md:py-8">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h3 className="text-lg md:text-xl font-bold mb-4">AMBULANCE DAR BOUAZZA</h3>

            {/* Liens de contact avec icônes */}
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-3 sm:space-y-0 sm:space-x-6 md:space-x-8 mb-6">
              <a href="tel:0667252555" className="flex items-center hover:text-red-400 transition-colors">
                <Phone className="h-4 w-4 mr-2" />
                <span className="text-sm md:text-base">0667252555</span>
              </a>

              <a
                href="mailto:sosambulancedarbouazza@gmail.com"
                className="flex items-center hover:text-red-400 transition-colors"
              >
                <Mail className="h-4 w-4 mr-2" />
                <span className="text-sm md:text-base break-all">sosambulancedarbouazza@gmail.com</span>
              </a>

              <a
                href="https://www.instagram.com/ambulance.dar.bouazza?igsh=bHU3M2Q5enJ3MDBt"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center hover:text-pink-400 transition-colors"
              >
                <Instagram className="h-4 w-4 mr-2" />
                <span className="text-sm md:text-base">@ambulance.dar.bouazza</span>
              </a>
            </div>

            <p className="text-xs md:text-sm text-gray-400">
              © {new Date().getFullYear()} Ambulance Dar Bouazza. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
