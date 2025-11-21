import React from "react";
import { Container } from "./container";
import { Heading } from "./Heading";
import { SubHeading } from "./subHeading";
import Link from "next/link";
import { Button } from "./ui/button";
import { LandingImages } from "../components/ui/landing-images";

export const Hero = () => {
  return (
    <section className="pt-10 md:pt-20 lg:pt-32">
      <Container>
        <Heading as="h1">
          Agents that do the work <br /> Approvals that keeps you safe.
        </Heading>

        <SubHeading className="py-8">
          Deploy AI agents that plan, act through your tools, and report
          outcomes -- without changing how your teams works.
        </SubHeading>
        <div className="flex items-center gap-6">
          <Button className="shadow-brand">Start your free trial</Button>
          <Button asChild variant="outline">
            <Link href="#">View role based demos</Link>
          </Button>
        </div>
        <LandingImages />
      </Container>
    </section>
  );
};
