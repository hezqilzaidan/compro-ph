"use client";

import { Facebook, Instagram, Whatsapp, Youtube } from "reicon-react";
import type { IconProps } from "reicon-react";

/**
 * Brand / social channel icons powered by Reicon (https://reicon.dev/icons).
 */
export function InstagramIcon(props: IconProps) {
  return <Instagram {...props} />;
}

export function FacebookIcon(props: IconProps) {
  return <Facebook {...props} />;
}

export function YoutubeIcon(props: IconProps) {
  return <Youtube {...props} />;
}

export function WhatsAppIcon(props: IconProps) {
  return <Whatsapp {...props} />;
}
