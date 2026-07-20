// Shared "brightness flare unfold" reveal for team portrait cards — see teamCardsStyling.md.
// clip-path grows from a zero-size point pinned at the top-left corner to the full rect, which
// (with matching 4-point vertex counts on both ends, required for GSAP/CSS clip-path
// interpolation) reads as the card unfolding diagonally toward the bottom-right corner.
export const TEAM_CARD_CLIP_HIDDEN = "polygon(0% 0%, 0% 0%, 0% 0%, 0% 0%)";
export const TEAM_CARD_CLIP_VISIBLE = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

export const TEAM_CARD_UNFOLD_DURATION = 1.3;
export const TEAM_CARD_STAGGER = 0.15;
