import { describe, expect, it } from "vitest";

import { buildEnquiryMailto, contact, mailto, pricing } from "@/data/site";

describe("contact links", () => {
  it("website enquiries email 78aaditya@gmail.com with the agreed subject", () => {
    expect(contact.intentions[0]?.href).toBe(
      "mailto:78aaditya@gmail.com?subject=Website%20Project%20Enquiry",
    );
  });

  it("opportunity enquiries use the Professional Opportunity subject", () => {
    expect(mailto("Professional Opportunity")).toBe(
      "mailto:78aaditya@gmail.com?subject=Professional%20Opportunity",
    );
  });

  it("the enquiry draft carries the visitor's choices", () => {
    const link = buildEnquiryMailto({
      name: "Riya",
      businessType: "Salon",
      plan: "Landing Page",
      details: "Need a booking page",
    });
    const body = decodeURIComponent(link.split("body=")[1] ?? "");
    expect(link.startsWith("mailto:78aaditya@gmail.com?subject=Website%20Project%20Enquiry")).toBe(true);
    expect(body).toContain("Name: Riya");
    expect(body).toContain("Business type: Salon");
    expect(body).toContain("Interested in: Landing Page");
    expect(body).toContain("Need a booking page");
  });
});

describe("introductory pricing", () => {
  it("starts at ₹2,999, ₹5,999 and ₹9,999", () => {
    expect(pricing.plans.map((p) => `${p.name} ${p.price}`)).toEqual([
      "Landing Page ₹2,999",
      "Business Website ₹5,999",
      "Custom Website ₹9,999",
    ]);
  });
});
