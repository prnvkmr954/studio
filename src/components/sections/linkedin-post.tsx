"use client";

import { SectionWrapper } from '@/components/layout/section-wrapper';
import { Linkedin } from 'lucide-react';

export function LinkedInPostSection() {
  const postUrl = "https://www.linkedin.com/embed/feed/update/urn:li:activity:7396166305302716416";

  return (
    <SectionWrapper id="linkedin-post" title="Featured Post" icon={Linkedin}>
      <div className="max-w-xl mx-auto">
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm overflow-hidden">
          <iframe 
            src={postUrl} 
            height="620" 
            width="504" 
            frameBorder="0" 
            allowFullScreen={true}
            title="Embedded post"
            className="w-full"
          ></iframe>
        </div>
      </div>
    </SectionWrapper>
  );
}
