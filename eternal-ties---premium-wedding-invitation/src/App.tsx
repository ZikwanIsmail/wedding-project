/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  Calendar, 
  MapPin, 
  Clock, 
  Music, 
  Music2, 
  Volume2, 
  VolumeX, 
  Send, 
  Gift, 
  Copy, 
  Check,
  ChevronDown
} from 'lucide-react';

// --- Types ---
interface GuestInfo {
  name: string;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

// --- Constants ---
const WEDDING_DATE = new Date('2026-12-31T09:00:00');
const MUSIC_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; // Placeholder elegant music

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [guestName, setGuestName] = useState('Tamu Undangan');
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isPlaying, setIsPlaying] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Parse URL for guest name
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const to = params.get('to');
    if (to) {
      setGuestName(to.replace(/\+/g, ' '));
    }
  }, []);

  // Countdown Logic
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date().getTime();
      const distance = WEDDING_DATE.getTime() - now;

      if (distance < 0) {
        clearInterval(timer);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handleOpenInvitation = () => {
    setIsOpen(true);
    setIsPlaying(true);
    if (audioRef.current) {
      audioRef.current.play().catch(err => console.log("Audio play failed:", err));
    }
  };

  const toggleMusic = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const copyToClipboard = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopied(id);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="relative min-h-screen overflow-x-hidden selection:bg-gold/30">
      <audio ref={audioRef} src={MUSIC_URL} loop />

      {/* Splash Screen / Overlay */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div 
            id="splash-screen"
            initial={{ opacity: 1 }}
            exit={{ y: '-100%', opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-cream text-center px-6"
          >
            <div className="absolute inset-0 bg-pattern pointer-events-none" />
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="relative z-10"
            >
              <Heart className="w-12 h-12 text-gold mx-auto mb-6 animate-pulse" />
              <h2 className="text-sm uppercase tracking-[0.3em] text-gold mb-2">The Wedding of</h2>
              <h1 className="text-5xl md:text-7xl font-serif text-charcoal mb-8">Romeo & Juliet</h1>
              
              <div className="mb-12">
                <p className="text-charcoal/60 text-sm mb-2">Kepada Yth. Bapak/Ibu/Saudara/i:</p>
                <h3 className="text-2xl font-serif text-charcoal italic">{guestName}</h3>
              </div>

              <button 
                id="btn-open"
                onClick={handleOpenInvitation}
                className="group relative px-8 py-3 bg-charcoal text-cream rounded-full overflow-hidden transition-all hover:bg-gold hover:text-charcoal"
              >
                <span className="relative z-10 flex items-center gap-2 font-medium tracking-widest">
                  <Send className="w-4 h-4" /> BUKA UNDANGAN
                </span>
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      {isOpen && (
        <main className="relative bg-cream">
          {/* Hero Section */}
          <section id="hero" className="relative h-screen flex items-center justify-center overflow-hidden">
            <div className="absolute inset-0 z-0">
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1920" 
                alt="Wedding Hero" 
                className="w-full h-full object-cover opacity-40"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-cream/20 via-transparent to-cream" />
            </div>
            
            <div className="relative z-10 text-center px-6">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
              >
                <span className="text-gold tracking-[0.4em] uppercase text-xs md:text-sm mb-4 block">Save The Date</span>
                <h1 className="text-6xl md:text-9xl font-serif text-charcoal mb-6">Romeo & Juliet</h1>
                <p className="text-xl md:text-2xl font-serif italic text-charcoal/80">31 Desember 2026</p>
                
                <motion.div 
                  animate={{ y: [0, 10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="mt-20 flex justify-center"
                >
                  <ChevronDown className="w-8 h-8 text-gold" />
                </motion.div>
              </motion.div>
            </div>
          </section>

          {/* Mempelai Section */}
          <section id="mempelai" className="py-24 px-6 max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-charcoal mb-4">Mempelai</h2>
              <div className="w-24 h-1 bg-gold mx-auto" />
            </div>

            <div className="grid md:grid-cols-2 gap-16 items-center">
              {/* Groom */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: -50 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative w-64 h-64 mx-auto mb-8 rounded-full overflow-hidden border-4 border-gold p-2">
                  <img 
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=800" 
                    alt="Groom" 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-3xl font-serif text-charcoal mb-2">Romeo Montague</h3>
                <p className="text-gold font-medium mb-4">@romeo_m</p>
                <p className="text-charcoal/60 leading-relaxed">
                  Putra dari <br />
                  <span className="font-semibold text-charcoal">Bapak Lord Montague & Ibu Lady Montague</span>
                </p>
              </motion.div>

              {/* Bride */}
              <motion.div 
                whileInView={{ opacity: 1, x: 0 }}
                initial={{ opacity: 0, x: 50 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="relative w-64 h-64 mx-auto mb-8 rounded-full overflow-hidden border-4 border-gold p-2">
                  <img 
                    src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=800" 
                    alt="Bride" 
                    className="w-full h-full object-cover rounded-full"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-3xl font-serif text-charcoal mb-2">Juliet Capulet</h3>
                <p className="text-gold font-medium mb-4">@juliet_c</p>
                <p className="text-charcoal/60 leading-relaxed">
                  Putri dari <br />
                  <span className="font-semibold text-charcoal">Bapak Lord Capulet & Ibu Lady Capulet</span>
                </p>
              </motion.div>
            </div>
          </section>

          {/* Countdown Section */}
          <section id="countdown" className="py-24 bg-charcoal text-cream relative overflow-hidden">
            <div className="absolute inset-0 bg-pattern opacity-5" />
            <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
              <h2 className="text-3xl font-serif mb-12">Menuju Hari Bahagia</h2>
              <div className="grid grid-cols-4 gap-4 md:gap-8">
                {[
                  { label: 'Hari', value: timeLeft.days },
                  { label: 'Jam', value: timeLeft.hours },
                  { label: 'Menit', value: timeLeft.minutes },
                  { label: 'Detik', value: timeLeft.seconds },
                ].map((item, idx) => (
                  <div key={idx} className="flex flex-col items-center">
                    <div className="w-16 h-16 md:w-24 md:h-24 flex items-center justify-center bg-gold/10 border border-gold/30 rounded-xl mb-2">
                      <span className="text-2xl md:text-4xl font-serif text-gold">{item.value}</span>
                    </div>
                    <span className="text-[10px] md:text-xs uppercase tracking-widest text-cream/60">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* Acara Section */}
          <section id="acara" className="py-24 px-6 max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-charcoal mb-4">Rangkaian Acara</h2>
              <div className="w-24 h-1 bg-gold mx-auto" />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              {/* Akad */}
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true }}
                className="glass-card p-10 rounded-3xl text-center shadow-xl"
              >
                <Heart className="w-10 h-10 text-gold mx-auto mb-6" />
                <h3 className="text-2xl font-serif text-charcoal mb-4">Akad Nikah</h3>
                <div className="space-y-4 text-charcoal/70 mb-8">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-gold" />
                    <span>Minggu, 31 Desember 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>08.00 - 10.00 WIB</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Masjid Agung Verona</span>
                  </div>
                </div>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2 border border-charcoal text-charcoal rounded-full hover:bg-charcoal hover:text-cream transition-colors"
                >
                  <MapPin className="w-4 h-4" /> LIHAT RUTE
                </a>
              </motion.div>

              {/* Resepsi */}
              <motion.div 
                whileInView={{ opacity: 1, y: 0 }}
                initial={{ opacity: 0, y: 30 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="glass-card p-10 rounded-3xl text-center shadow-xl"
              >
                <Heart className="w-10 h-10 text-gold mx-auto mb-6" />
                <h3 className="text-2xl font-serif text-charcoal mb-4">Resepsi</h3>
                <div className="space-y-4 text-charcoal/70 mb-8">
                  <div className="flex items-center justify-center gap-2">
                    <Calendar className="w-4 h-4 text-gold" />
                    <span>Minggu, 31 Desember 2026</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <Clock className="w-4 h-4 text-gold" />
                    <span>11.00 - Selesai</span>
                  </div>
                  <div className="flex items-center justify-center gap-2">
                    <MapPin className="w-4 h-4 text-gold" />
                    <span>Grand Ballroom Verona Hotel</span>
                  </div>
                </div>
                <a 
                  href="https://maps.google.com" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-2 border border-charcoal text-charcoal rounded-full hover:bg-charcoal hover:text-cream transition-colors"
                >
                  <MapPin className="w-4 h-4" /> LIHAT RUTE
                </a>
              </motion.div>
            </div>
          </section>

          {/* Gallery Section */}
          <section id="gallery" className="py-24 bg-cream/50">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-serif text-charcoal mb-4">Galeri Foto</h2>
              <div className="w-24 h-1 bg-gold mx-auto" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-4 max-w-7xl mx-auto">
              {[
                'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1522673607200-164883212c2f?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1465495910483-0d6745756038?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800',
                'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800',
              ].map((img, idx) => (
                <motion.div 
                  key={idx}
                  whileHover={{ scale: 1.05 }}
                  className="aspect-square overflow-hidden rounded-2xl shadow-lg"
                >
                  <img src={img} alt={`Gallery ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>
          </section>

          {/* RSVP & Wish Section */}
          <section id="rsvp" className="py-24 px-6 max-w-3xl mx-auto">
            <div className="glass-card p-10 rounded-3xl shadow-2xl">
              <div className="text-center mb-10">
                <h2 className="text-3xl font-serif text-charcoal mb-2">Konfirmasi Kehadiran</h2>
                <p className="text-charcoal/60">Mohon konfirmasi kehadiran Anda melalui form di bawah ini.</p>
              </div>

              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Nama Lengkap</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                    placeholder="Masukkan nama Anda"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Kehadiran</label>
                  <select className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all">
                    <option>Hadir</option>
                    <option>Tidak Hadir</option>
                    <option>Masih Ragu</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-charcoal/80 mb-2">Pesan & Ucapan Doa</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 rounded-xl border border-gold/30 focus:ring-2 focus:ring-gold focus:border-transparent outline-none transition-all"
                    placeholder="Tuliskan ucapan selamat Anda"
                  />
                </div>
                <button className="w-full py-4 bg-charcoal text-cream rounded-xl font-semibold tracking-widest hover:bg-gold hover:text-charcoal transition-all shadow-lg">
                  KIRIM KONFIRMASI
                </button>
              </form>
            </div>
          </section>

          {/* Gift Section */}
          <section id="gift" className="py-24 px-6 bg-charcoal text-cream text-center">
            <div className="max-w-4xl mx-auto">
              <Gift className="w-12 h-12 text-gold mx-auto mb-6" />
              <h2 className="text-3xl font-serif mb-4">Kado Digital</h2>
              <p className="text-cream/60 mb-12">Doa restu Anda merupakan karunia yang sangat berarti bagi kami. Namun jika Anda ingin memberikan tanda kasih, Anda dapat mengirimkannya melalui:</p>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-cream/5 p-8 rounded-2xl border border-gold/20">
                  <h3 className="text-xl font-serif text-gold mb-4">Bank BCA</h3>
                  <p className="text-2xl font-mono mb-2">1234567890</p>
                  <p className="text-sm text-cream/60 mb-6">a.n Romeo Montague</p>
                  <button 
                    onClick={() => copyToClipboard('1234567890', 'bca')}
                    className="flex items-center gap-2 mx-auto px-4 py-2 bg-gold/10 text-gold rounded-full border border-gold/30 hover:bg-gold hover:text-charcoal transition-all"
                  >
                    {copied === 'bca' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied === 'bca' ? 'TERSALIN' : 'SALIN REKENING'}
                  </button>
                </div>
                <div className="bg-cream/5 p-8 rounded-2xl border border-gold/20">
                  <h3 className="text-xl font-serif text-gold mb-4">Bank Mandiri</h3>
                  <p className="text-2xl font-mono mb-2">0987654321</p>
                  <p className="text-sm text-cream/60 mb-6">a.n Juliet Capulet</p>
                  <button 
                    onClick={() => copyToClipboard('0987654321', 'mandiri')}
                    className="flex items-center gap-2 mx-auto px-4 py-2 bg-gold/10 text-gold rounded-full border border-gold/30 hover:bg-gold hover:text-charcoal transition-all"
                  >
                    {copied === 'mandiri' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                    {copied === 'mandiri' ? 'TERSALIN' : 'SALIN REKENING'}
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Footer */}
          <footer className="py-12 bg-cream text-center border-t border-gold/10">
            <p className="text-charcoal/40 text-sm tracking-widest uppercase">Created with Love by Romeo & Juliet</p>
            <p className="text-charcoal/20 text-[10px] mt-2">© 2026 Wedding Invitation</p>
          </footer>

          {/* Music Player Toggle */}
          <button 
            onClick={toggleMusic}
            className="fixed bottom-6 right-6 z-40 w-12 h-12 bg-charcoal text-gold rounded-full flex items-center justify-center shadow-2xl border border-gold/30 animate-float"
          >
            {isPlaying ? <Volume2 className="w-6 h-6" /> : <VolumeX className="w-6 h-6" />}
          </button>
        </main>
      )}
    </div>
  );
}
