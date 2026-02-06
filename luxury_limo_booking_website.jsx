import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

export default function LuxuryLimoWebsite() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    pickup: "",
    dropoff: "",
    date: "",
    message: "",
  });

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center bg-[url('https://images.unsplash.com/photo-1549924231-f129b911e442')] bg-cover bg-center">
        <div className="absolute inset-0 bg-black/70" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="relative text-center max-w-3xl px-6"
        >
          <h1 className="text-5xl font-bold mb-4">Elite Luxury Limo Services</h1>
          <p className="text-lg text-gray-300 mb-6">
            Premium chauffeur-driven limousine transportation for airport, corporate, and special events
          </p>
          <Button className="text-lg px-8 py-6 rounded-2xl">Book Now</Button>
        </motion.div>
      </section>

      {/* Services */}
      <section className="py-20 bg-neutral-950">
        <h2 className="text-4xl font-semibold text-center mb-12">Our Services</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-6">
          {["Airport Transfers", "Corporate Travel", "Weddings & Events"].map((s) => (
            <Card key={s} className="bg-neutral-900 border-none rounded-2xl shadow-lg">
              <CardContent className="p-8 text-center">
                <h3 className="text-2xl font-semibold mb-3">{s}</h3>
                <p className="text-gray-400">Luxury vehicles, punctual service, and professional chauffeurs.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Booking Form */}
      <section className="py-20 bg-black" id="booking">
        <h2 className="text-4xl font-semibold text-center mb-12">Book & Pay Online</h2>
        <div className="max-w-4xl mx-auto px-6">
          <Card className="bg-neutral-900 border-none rounded-2xl">
            <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              <Input placeholder="Full Name" />
              <Input placeholder="Email" />
              <Input placeholder="Phone Number" />
              <Input placeholder="Pickup Location" />
              <Input placeholder="Drop-off Location" />
              <Input type="date" />
              <Input placeholder="Select Vehicle (Escalade, Suburban, Sprinter)" />
              <Input placeholder="Estimated Price (e.g. $250)" />
              <Textarea placeholder="Additional Details" className="md:col-span-2" />

              {/* Stripe Payment Button */}
              <Button className="md:col-span-2 text-lg py-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700">
                Pay & Confirm Booking
              </Button>

              <p className="md:col-span-2 text-center text-sm text-gray-400">
                Secure payment powered by Stripe. Your booking is confirmed instantly after payment.
              </p>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-neutral-950 text-center text-gray-500">
      <footer className="py-8 bg-neutral-950 text-center text-gray-500">
        © {new Date().getFullYear()} Elite Luxury Limo. All rights reserved.
      </footer>
    </div>
  );
}
