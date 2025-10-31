import React, { useContext } from "react";
import Hero from "../components/Hero";
import Biography from "../components/Biography";
import Departments from "../components/Departments";
import MessageForm from "../components/MessageForm";
import RecommendedDoctors from "../components/RecommendedDoctors";
import { Context } from "../main";

const Home = () => {
  const { user } = useContext(Context);

  return (
    <>
      <Hero
        title={"Welcome to CareConnect | Empowering Health Through Connection"}
        imageUrl="/Images/hero.png"
      />
      <Biography imageUrl="/Images/About.png" />
      <Departments />

      {/* Recommended doctors section */}
      {user?.address && (
        <RecommendedDoctors patientAddress={user.address} />
      )}

      <MessageForm />
    </>
  );
};

export default Home;
