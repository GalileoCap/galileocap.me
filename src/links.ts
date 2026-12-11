// Links that leave the site open in a new tab. Mail and in-page links do not.
export const newTab = (href: string) => (/^https?:/.test(href) ? { target: "_blank", rel: "noopener" } : {});
