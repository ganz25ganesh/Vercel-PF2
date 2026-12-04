import { describe, it, expect, beforeEach } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { ThemeProvider } from "@/components/site/ThemeProvider";
import Layout from "@/components/site/Layout";
import Index from "@/pages/Index";
import Portfolio from "@/pages/Portfolio";
import CaseStudies from "@/pages/CaseStudies";
import CaseStudyDetail from "@/pages/CaseStudyDetail";
import Experience from "@/pages/Experience";
import Resume from "@/pages/Resume";
import Contact from "@/pages/Contact";
import { adPosters, adReels, agencyBrands } from "@/data/site";

function renderAt(route: string) {
  return render(
    <HelmetProvider>
      <ThemeProvider>
        <MemoryRouter initialEntries={[route]}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Index />} />
              <Route path="/portfolio" element={<Portfolio />} />
              <Route path="/case-studies" element={<CaseStudies />} />
              <Route path="/case-studies/:slug" element={<CaseStudyDetail />} />
              <Route path="/experience" element={<Experience />} />
              <Route path="/resume" element={<Resume />} />
              <Route path="/contact" element={<Contact />} />
            </Route>
          </Routes>
        </MemoryRouter>
      </ThemeProvider>
    </HelmetProvider>,
  );
}

describe("Recruiter-only blended portfolio", () => {
  beforeEach(() => {
    window.scrollTo = () => {};
    class MockIntersectionObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    }
    window.IntersectionObserver = MockIntersectionObserver as unknown as typeof IntersectionObserver;
  });

  it("renders recruiter-focused home page without freelance or commercial pitches", () => {
    const { container } = renderAt("/");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Full-funnel paid media/i);
    expect(container.textContent).not.toMatch(/Work With Me — Freelance/i);
    expect(container.textContent).not.toMatch(/Explore packages & pricing/i);
    expect(container.textContent).not.toMatch(/Book a discovery call/i);
  });

  it("renders /portfolio with all 24 ad posters, 8 reels, in-house ops, agency brands, and interactive lightbox", () => {
    renderAt("/portfolio");
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/Creative work that actually converted/i);
    expect(adPosters).toHaveLength(24);
    expect(adReels).toHaveLength(8);
    expect(agencyBrands).toHaveLength(11);

    const firstPosterBtn = screen.getByLabelText(/Inspect ad creative 1 of 24/i);
    fireEvent.click(firstPosterBtn);
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByText("Creative 1 / 24")).toBeInTheDocument();
  });

  it("renders deep-dive Meta Ads and Google Ads case studies with recruiter CTAs", () => {
    const { unmount } = renderAt("/case-studies/meta-ads-fertility-full-funnel");
    expect(screen.getByText(/Case Study 01/i)).toBeInTheDocument();
    expect(screen.getByText(/Monthly leads vs. cost per lead/i)).toBeInTheDocument();
    unmount();

    renderAt("/case-studies/google-ads-healthcare-restructure");
    expect(screen.getByText(/Case Study 02/i)).toBeInTheDocument();
    expect(screen.getByText(/Account 2, month-wise deep dive/i)).toBeInTheDocument();
  });

  it("renders Experience and Resume with real career history and MCA/BCA education", () => {
    const { unmount } = renderAt("/experience");
    expect(screen.getByText(/Aakash Fertility Centre/i)).toBeInTheDocument();
    expect(screen.getByText(/Weboin Technologies/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Tech Mahindra/i).length).toBeGreaterThanOrEqual(2);
    expect(screen.getByText(/Master of Computer Applications/i)).toBeInTheDocument();
    unmount();

    renderAt("/resume");
    expect(screen.getByText(/Save \/ Print PDF/i)).toBeInTheDocument();
  });
});
