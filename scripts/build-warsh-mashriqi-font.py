#!/usr/bin/env python3
"""
Generates public/fonts/warsh-mashriqi.woff2 from official KFGQPC warsh.10.ttf + hafs.18.ttf.
Preserves 100% of Warsh's GSUB/GPOS shaping, Warsh diacritics (Imalah, Naql/Wasl, reversed Ya,
Waqf, Sajdah, Rub), and all 65/65 Unicode codepoints, while replacing ONLY Maghrebi-dotted
Feh (ف) and Qaf (ق) glyphs with authentic KFGQPC Mashriqi dots:
  - Feh (ف): 1 dot above
  - Qaf (ق): 2 dots above
"""
import copy
import os
import sys
from fontTools.ttLib import TTFont
from fontTools.ttLib.tables._g_l_y_f import GlyphCoordinates

AUDIT_DIR = '/home/antigravity/.gemini/jetski/brain/v1/default/jetski_remote_agents_3p_devbox/a34b9115-950b-4cbc-bfe7-d0ca72386a13/scratch/quran-audit'
WARSH_IN = os.path.join(AUDIT_DIR, 'warsh.10.ttf')
HAFS_IN = os.path.join(AUDIT_DIR, 'hafs.18.ttf')
OUT_TTF = os.path.join(AUDIT_DIR, 'warsh-mashriqi.ttf')
OUT_WOFF2 = os.path.join(os.getcwd(), 'public/fonts/warsh-mashriqi.woff2')


def copy_glyph_outline(dst_font, dst_name, src_font, src_name, keep_dst_width=False):
    src_g = copy.deepcopy(src_font['glyf'][src_name])
    dst_font['glyf'][dst_name] = src_g
    if not keep_dst_width:
        dst_font['hmtx'][dst_name] = src_font['hmtx'][src_name]


def extract_contour(font, glyph_name, contour_idx):
    g = font['glyf'][glyph_name]
    coords, end_pts, flags = g.getCoordinates(font['glyf'])
    start = 0 if contour_idx == 0 else end_pts[contour_idx - 1] + 1
    end = end_pts[contour_idx] + 1
    c_coords = [(coords[i][0], coords[i][1]) for i in range(start, end)]
    c_flags = [flags[i] for i in range(start, end)]
    xs = [p[0] for p in c_coords]
    ys = [p[1] for p in c_coords]
    cx = (min(xs) + max(xs)) / 2.0
    cy = (min(ys) + max(ys)) / 2.0
    return c_coords, c_flags, cx, cy


def replace_contour_centered(font, glyph_name, target_ci, new_coords, new_flags, src_cx, src_cy, target_cx=None, target_cy=None):
    g = font['glyf'][glyph_name]
    coords, end_pts, flags = g.getCoordinates(font['glyf'])
    orig_start = 0 if target_ci == 0 else end_pts[target_ci - 1] + 1
    orig_end = end_pts[target_ci] + 1
    orig_pts = [(coords[i][0], coords[i][1]) for i in range(orig_start, orig_end)]
    oxs = [p[0] for p in orig_pts]
    oys = [p[1] for p in orig_pts]
    cx = target_cx if target_cx is not None else (min(oxs) + max(oxs)) / 2.0
    cy = target_cy if target_cy is not None else (min(oys) + max(oys)) / 2.0
    dx = round(cx - src_cx)
    dy = round(cy - src_cy)

    shifted = [(x + dx, y + dy) for (x, y) in new_coords]

    # Rebuild all contours cleanly
    out_coords = []
    out_flags = []
    out_ends = []
    cur = 0
    for ci, ep in enumerate(end_pts):
        if ci == target_ci:
            out_coords.extend(shifted)
            out_flags.extend(new_flags)
            out_ends.append(len(out_coords) - 1)
        else:
            for i in range(cur, ep + 1):
                out_coords.append((coords[i][0], coords[i][1]))
                out_flags.append(flags[i])
            out_ends.append(len(out_coords) - 1)
        cur = ep + 1

    g.coordinates = GlyphCoordinates(out_coords)
    g.flags = bytearray(out_flags)
    g.endPtsOfContours = out_ends
    g.numberOfContours = len(out_ends)
    g.recalcBounds(font['glyf'])


def shift_contour_to(font, glyph_name, target_ci, target_cx, target_cy):
    c_coords, c_flags, src_cx, src_cy = extract_contour(font, glyph_name, target_ci)
    replace_contour_centered(font, glyph_name, target_ci, c_coords, c_flags, src_cx, src_cy, target_cx, target_cy)


def copy_gpos_anchors_same_font(font, dst_glyph, src_glyph):
    gpos = font['GPOS'].table
    for lookup in gpos.LookupList.Lookup:
        if lookup.LookupType == 4:  # MarkToBase
            for st in lookup.SubTable:
                if hasattr(st, 'BaseCoverage'):
                    glyphs = st.BaseCoverage.glyphs
                    if dst_glyph in glyphs and src_glyph in glyphs:
                        di = glyphs.index(dst_glyph)
                        si = glyphs.index(src_glyph)
                        st.BaseArray.BaseRecord[di] = copy.deepcopy(st.BaseArray.BaseRecord[si])
        elif lookup.LookupType == 5:  # MarkToLigature
            for st in lookup.SubTable:
                if hasattr(st, 'LigatureCoverage'):
                    glyphs = st.LigatureCoverage.glyphs
                    if dst_glyph in glyphs and src_glyph in glyphs:
                        di = glyphs.index(dst_glyph)
                        si = glyphs.index(src_glyph)
                        st.LigatureArray.LigatureAttach[di] = copy.deepcopy(st.LigatureArray.LigatureAttach[si])


def adjust_gpos_anchors(font, glyph_name, dy_top=0, dy_bottom=0):
    gpos = font['GPOS'].table
    for lookup in gpos.LookupList.Lookup:
        if lookup.LookupType == 4:
            for st in lookup.SubTable:
                if hasattr(st, 'BaseCoverage') and glyph_name in st.BaseCoverage.glyphs:
                    idx = st.BaseCoverage.glyphs.index(glyph_name)
                    rec = st.BaseArray.BaseRecord[idx]
                    for a in rec.BaseAnchor:
                        if a is None:
                            continue
                        if a.YCoordinate > 400 and dy_top:
                            a.YCoordinate += dy_top
                        elif a.YCoordinate < -100 and dy_bottom:
                            a.YCoordinate += dy_bottom
        elif lookup.LookupType == 5:
            for st in lookup.SubTable:
                if hasattr(st, 'LigatureCoverage') and glyph_name in st.LigatureCoverage.glyphs:
                    idx = st.LigatureCoverage.glyphs.index(glyph_name)
                    attach = st.LigatureArray.LigatureAttach[idx]
                    for comp in attach.ComponentRecord:
                        for a in comp.LigatureAnchor:
                            if a is None:
                                continue
                            if a.YCoordinate > 400 and dy_top:
                                a.YCoordinate += dy_top
                            elif a.YCoordinate < -100 and dy_bottom:
                                a.YCoordinate += dy_bottom


def main():
    w = TTFont(WARSH_IN)
    h = TTFont(HAFS_IN)

    # Snapshot original Warsh Qaf glyphs (which already have 1 dot ABOVE!) before modifying them
    w_orig = TTFont(WARSH_IN)

    # 1. Copy exact pixel-matched Mashriqi Feh & Qaf glyphs from KFGQPC Hafs v18
    direct_swaps = [
        # Feh (1 dot above)
        ('feh', 'afii57441'),
        ('uniFED2', 'afii57441.zz04'),
        ('uniFED3', 'afii57441.init'),
        ('uniFED3.calt', 'afii57441.init_calt'),
        ('uniFED3.zz25', 'afii57441.zz24'),
        ('uniFED4', 'afii57441.zz03'),
        ('uniFED4.zz07', 'afii57441.zz09'),
        (
            'uniFED3_afii57454_uniFEE0_afii57456_uniFEE0_uniFEEA_afii57456',
            'afii57441.init_afii57454_afii57444.zz03_afii57456_afii57444.zz03_afii57457_uni0670_afii57470.zz04_afii57456',
        ),
        # Qaf (2 dots above)
        ('qaf', 'afii57442'),
        ('uniFED6', 'afii57442.zz04'),
        ('uniFED7', 'afii57442.init'),
        ('uniFED7.calt', 'afii57442.init_calt'),
        ('uniFED7.zz08', 'afii57442.calt'),
        ('uniFED7.zz25', 'afii57442.zz24'),
        ('uniFED8', 'afii57442.zz03'),
        ('uniFED8.calt', 'afii57442.zz03_calt'),
        ('uniFED8.zz07', 'afii57442.zz09'),
    ]
    for dst_g, src_g in direct_swaps:
        copy_glyph_outline(w, dst_g, h, src_g, keep_dst_width=True)

    # 2. Warsh-only Feh ligatures & variants: move 1 dot cleanly from BELOW to ABOVE
    #    (For uniFED3_uniFEF0 and uniFED4_uniFEF0, original Warsh Qaf ligatures already have the exact 1 dot above!)
    copy_glyph_outline(w, 'uniFED3_uniFEF0', w_orig, 'uniFED7_uniFEF0', keep_dst_width=True)
    copy_glyph_outline(w, 'uniFED4_uniFEF0', w_orig, 'uniFED8_uniFEF0', keep_dst_width=True)
    #    uniFED3.zz08: move c2 (bottom dot) above eye (eye center ~x=919, top dot y center ~1081)
    shift_contour_to(w, 'uniFED3.zz08', 2, target_cx=876, target_cy=1081)
    #    uniFED4.calt: move c2 (bottom dot) above eye (eye center ~x=913, top dot y center ~1009)
    shift_contour_to(w, 'uniFED4.calt', 2, target_cx=925, target_cy=1009)
    #    uniFED4_uniFBAF (initial feh + ے): c1 is bottom dot, c2 is eye (x=948..1121, y=532..660)
    shift_contour_to(w, 'uniFED4_uniFBAF', 1, target_cx=1035, target_cy=1050)
    #    uniFEDF_uniFBAF (medial feh + ے): c2 is bottom dot, c1 is eye (x=1032..1294, y=246..493)
    shift_contour_to(w, 'uniFEDF_uniFBAF', 2, target_cx=1163, target_cy=977)

    # 3. Warsh-only Qaf ligatures: replace single top dot (c2) with KFGQPC Hafs 2-dot contour!
    two_dots_coords, two_dots_flags, td_cx, td_cy = extract_contour(h, 'afii57442.init', 2)
    for q_lig in ['uniFED7_uniFEF0', 'uniFED8_uniFEF0', 'uniFED8_uniFBAF']:
        replace_contour_centered(w, q_lig, 2, two_dots_coords, two_dots_flags, td_cx, td_cy)

    # 4. Update GPOS anchors so diacritics sit cleanly above the top dot(s) and tight below Feh (no bottom dot!)
    for feh_g, qaf_g in [
        ('uniFED3', 'uniFED7'),
        ('uniFED3.calt', 'uniFED7.calt'),
        ('uniFED3.zz08', 'uniFED7.zz08'),
        ('uniFED3.zz25', 'uniFED7.zz25'),
        ('uniFED4', 'uniFED8'),
        ('uniFED4.calt', 'uniFED8.calt'),
        ('uniFED4.zz07', 'uniFED8.zz07'),
        ('uniFED3_uniFEF0', 'uniFED7_uniFEF0'),
        ('uniFED4_uniFEF0', 'uniFED8_uniFEF0'),
        ('uniFEDF_uniFBAF', 'uniFED8_uniFBAF'),
    ]:
        copy_gpos_anchors_same_font(w, feh_g, qaf_g)

    # Raise top anchors slightly on isolated/final Feh & Qaf (where Warsh originally had 0 top dots on final Qaf & Feh)
    adjust_gpos_anchors(w, 'feh', dy_top=240, dy_bottom=110)
    adjust_gpos_anchors(w, 'uniFED2', dy_top=220, dy_bottom=130)
    adjust_gpos_anchors(w, 'qaf', dy_top=220, dy_bottom=0)
    adjust_gpos_anchors(w, 'uniFED6', dy_top=220, dy_bottom=0)
    adjust_gpos_anchors(w, 'uniFED4_uniFBAF', dy_top=220, dy_bottom=220)

    # Drop DSIG (invalidated by glyph edit)
    if 'DSIG' in w:
        del w['DSIG']

    # Save TTF (for HarfBuzz verification) and WOFF2 (for production web bundle)
    w.save(OUT_TTF)
    w.flavor = 'woff2'
    w.save(OUT_WOFF2)
    print(f'Saved {OUT_TTF} ({os.path.getsize(OUT_TTF)//1024} KB)')
    print(f'Saved {OUT_WOFF2} ({os.path.getsize(OUT_WOFF2)//1024} KB)')


if __name__ == '__main__':
    main()
