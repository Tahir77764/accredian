"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import TrackRecord from "@/components/TrackRecord";
import Partnerships from "@/components/Partnerships";
import DomainExpertise from "@/components/DomainExpertise";
import AccredianEdge from "@/components/AccredianEdge";
import CourseSegmentation from "@/components/CourseSegmentation";
import StrategicSkill from "@/components/StrategicSkill";
import CatFramework from "@/components/CatFramework";
import DeliveryStrategy from "@/components/DeliveryStrategy";
import FAQ from "@/components/FAQ";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import EnquireModal from "@/components/EnquireModal";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <main className="min-h-screen bg-gray-50">
      <Navbar onEnquireClick={openModal} />
      <div id="hero"><Hero onEnquireClick={openModal} /></div>
      <div id="stats"><TrackRecord /></div>
      <div id="partnerships"><Partnerships /></div>
      <div id="edge"><AccredianEdge /></div>
      <DomainExpertise />
      <CourseSegmentation />
      <StrategicSkill />
      <div id="framework"><CatFramework /></div>
      <div id="strategy"><DeliveryStrategy onEnquireClick={openModal} /></div>
      <div id="faq"><FAQ onEnquireClick={openModal} /></div>
      <div id="testimonials"><Testimonials onEnquireClick={openModal} /></div>
      <Footer onEnquireClick={openModal} />

      <EnquireModal isOpen={isModalOpen} onClose={closeModal} />
    </main>
  );
}
