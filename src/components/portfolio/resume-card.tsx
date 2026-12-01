"use client";

import { ChevronRightIcon } from "lucide-react";
import { useTranslations } from "next-intl";

import { CustomReactMarkdown } from "@/components/react-markdown";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ResumeCardProps {
  logoUrl: string;
  logoClassName?: string;
  altText: string;
  title: string;
  subtitle?: string;
  href?: string;
  badges?: readonly string[];
  period: string;
  description?: string;
  useMarkdown?: boolean;
  location?: string;
  defaultExpanded?: boolean;
}

export const ResumeCard = ({
  logoUrl,
  logoClassName,
  altText,
  title,
  subtitle,
  href,
  badges,
  period,
  description,
  useMarkdown = false,
  location,
  defaultExpanded = false,
}: ResumeCardProps) => {
  const t = useTranslations();
  const heading = (
    <>
      <Avatar className="bg-muted size-11 shrink-0 border">
        <AvatarImage
          src={logoUrl}
          alt={altText}
          className={cn("object-contain", logoClassName)}
        />
        <AvatarFallback>{altText[0]}</AvatarFallback>
      </Avatar>
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
          <h3 className="text-sm leading-snug font-semibold">{title}</h3>
          <span className="text-muted-foreground text-xs tabular-nums">
            {period}
          </span>
        </div>
        {subtitle && <p className="text-xs leading-relaxed">{subtitle}</p>}
        {location && (
          <p className="text-muted-foreground text-xs">{location}</p>
        )}
        {badges && badges.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {badges.map((badge) => (
              <Badge key={badge} variant="secondary">
                {badge}
              </Badge>
            ))}
          </div>
        )}
      </div>
      {description && (
        <ChevronRightIcon
          aria-hidden="true"
          className="text-muted-foreground size-4 shrink-0 transition-transform group-open:rotate-90"
        />
      )}
    </>
  );

  return (
    <Card className="border-border rounded-none border-b py-3 last:border-0">
      {description ? (
        <details className="group" open={defaultExpanded}>
          <summary className="flex cursor-pointer list-none items-start gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
            {heading}
          </summary>
          <div className="mt-3 space-y-3 text-sm leading-relaxed sm:ml-14">
            {useMarkdown ? (
              <CustomReactMarkdown>{description}</CustomReactMarkdown>
            ) : (
              <p>{description}</p>
            )}
            {href && (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-block text-xs underline underline-offset-4"
              >
                {t("sections.visitOrganisation", { title })} &rarr;
              </a>
            )}
          </div>
        </details>
      ) : href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-start gap-3 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          {heading}
        </a>
      ) : (
        <div className="flex items-start gap-3">{heading}</div>
      )}
    </Card>
  );
};
