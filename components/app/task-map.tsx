"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useRef } from "react";
import { useIsDark } from "@/components/app/use-is-dark";
import { formatRupees } from "@/lib/format";
import { CURRENT_LOCATION } from "@/lib/mock-data";
import type { Task } from "@/lib/types";

/* Basemap in greyscale, so the map matches the black and white brand. Light and dark tiles follow the theme. */
const TILES = {
  light: "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png",
  dark: "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png",
};
const ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions" target="_blank" rel="noopener noreferrer">CARTO</a>';

type Props = {
  tasks: Task[];
  activeId: string | null;
  onSelect: (id: string) => void;
  className?: string;
};

export function TaskMap({ tasks, activeId, onSelect, className = "" }: Props) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileRef = useRef<L.TileLayer | null>(null);
  const markersRef = useRef<L.LayerGroup | null>(null);
  const isDark = useIsDark();

  // Keep the latest click handler without re-creating every marker.
  const onSelectRef = useRef(onSelect);
  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Create the map once, with a user marker and 1 km and 3 km rings.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const map = L.map(el, { zoomControl: false, attributionControl: true }).setView(
      [CURRENT_LOCATION.lat, CURRENT_LOCATION.lng],
      13,
    );
    L.control.zoom({ position: "bottomright" }).addTo(map);

    [1000, 3000].forEach((radius) => {
      L.circle([CURRENT_LOCATION.lat, CURRENT_LOCATION.lng], {
        radius,
        color: "#71717a",
        weight: 1,
        dashArray: "4 6",
        fill: false,
        interactive: false,
      }).addTo(map);
    });

    L.marker([CURRENT_LOCATION.lat, CURRENT_LOCATION.lng], {
      interactive: false,
      icon: L.divIcon({ className: "", html: '<span class="me-dot" aria-hidden="true"></span>', iconSize: [16, 16] }),
    })
      .bindTooltip("You are here", { direction: "top", offset: [0, -10] })
      .addTo(map);

    markersRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
      tileRef.current = null;
      markersRef.current = null;
    };
  }, []);

  // Swap the basemap when the theme changes.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    tileRef.current?.remove();
    tileRef.current = L.tileLayer(isDark ? TILES.dark : TILES.light, {
      attribution: ATTRIBUTION,
      subdomains: "abcd",
      maxZoom: 19,
    }).addTo(map);
    tileRef.current.bringToBack();
  }, [isDark]);

  // Draw one pin per task. The active pin is inverted and sits on top.
  useEffect(() => {
    const layer = markersRef.current;
    if (!layer) return;
    layer.clearLayers();

    tasks.forEach((task) => {
      const active = task.id === activeId;
      const marker = L.marker([task.lat, task.lng], {
        icon: L.divIcon({
          className: "mp-icon",
          html: `<span class="mp${active ? " mp-on" : ""}${task.urgent ? " mp-urgent" : ""}">${formatRupees(task.amount)}</span>`,
          iconSize: undefined,
        }),
        title: task.title,
        alt: task.title,
        zIndexOffset: active ? 1000 : 0,
        keyboard: false,
      });
      marker.on("click", () => onSelectRef.current(task.id));
      layer.addLayer(marker);
    });
  }, [tasks, activeId]);

  // Fit the view to the results. With no results, return to the user's area.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    if (tasks.length === 0) {
      map.setView([CURRENT_LOCATION.lat, CURRENT_LOCATION.lng], 13);
      return;
    }
    const points = tasks.map((t) => L.latLng(t.lat, t.lng));
    points.push(L.latLng(CURRENT_LOCATION.lat, CURRENT_LOCATION.lng));
    map.fitBounds(L.latLngBounds(points), { padding: [48, 48], maxZoom: 14 });
  }, [tasks]);

  return (
    <div
      ref={containerRef}
      role="region"
      aria-label="Map of tasks near you"
      className={`relative z-0 overflow-hidden rounded-2xl border border-border bg-muted ${className}`}
    />
  );
}
