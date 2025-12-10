# Teams Page - Testing Checklist

## Desktop Testing (≥1200px)

- [ ] **Chapter Order**: Chapters A→D appear in correct order
- [ ] **Domain Blocks**: All domains visible as vertical blocks, max-width 90%
- [ ] **Domain Block Centering**: Blocks are centered, stacked vertically
- [ ] **Member Cards Always Visible**: All members visible without clicking
- [ ] **Member Hierarchy**: Leads/Co-Leads appear first, then seniors, then juniors
- [ ] **Member Card Hover**: Subtle lift + shadow on hover (desktop only)
- [ ] **E-Cell Core**: Section is centered and visually stable
- [ ] **EOC**: Section remains visually stable (if separate section exists)
- [ ] **Page Length**: Page is significantly shorter (40-55% reduction)

## Tablet Testing (768px-1199px)

- [ ] **Domain Blocks**: All domains visible, stacked vertically
- [ ] **Block Width**: Domain blocks max 90% screen width, centered
- [ ] **Hover Effects**: Subtle hover on member cards (desktop only)
- [ ] **Member Grid**: Hierarchical rows display correctly

## Mobile Testing (<768px)

- [ ] **Domain Blocks**: All domains visible, stacked vertically
- [ ] **Block Width**: Domain blocks max 90% screen width, centered
- [ ] **No Hover Effects**: Hover animations disabled on mobile
- [ ] **No Interactions**: No tap/click needed - all content visible
- [ ] **Parallax Reduced**: Texture parallax is minimal or disabled
- [ ] **Member Grid**: All member rows are readable and properly sized
- [ ] **Reduced Spacing**: Less padding between domains and chapters

## Functionality Testing

- [ ] **Always Visible**: All domains show all members immediately
- [ ] **Member Display**: All members render correctly in hierarchical rows
- [ ] **Role Sorting**: Members appear in correct hierarchy (Lead → Co-Lead → Senior → Junior)
- [ ] **Empty States**: Domains with only Co-Leads or only Seniors work (rows skip automatically)
- [ ] **No Expansion**: No click/tap interactions on domain blocks
- [ ] **Page Length**: Page is 40-55% shorter than previous version
- [ ] **Spacing**: Reduced padding and gaps between sections

## Accessibility Testing

- [ ] **Alt Text**: Member images have proper alt text (from imageAlt or name+role)
- [ ] **Text Contrast**: All text meets AA contrast standards
- [ ] **Keyboard Focus**: All interactive elements are keyboard accessible
- [ ] **Screen Reader**: Test with screen reader (NVDA/JAWS/VoiceOver)

## Performance Testing

- [ ] **No Console Errors**: Check browser console for errors
- [ ] **Smooth Scroll**: Page scrolls smoothly without jank
- [ ] **Animation Performance**: All animations use transform/opacity only
- [ ] **Image Loading**: Images use loading="lazy"
- [ ] **No Layout Thrashing**: No repaints on scroll
- [ ] **Reduced Motion**: Animations respect prefers-reduced-motion

## Visual Regression

- [ ] **E-Cell Core**: No visual changes to core team section
- [ ] **EOC Section**: No visual changes to EOC section (if separate)
- [ ] **Overall Layout**: Page height is reduced compared to previous version
- [ ] **Card Consistency**: All domain cards have uniform appearance
- [ ] **Centering**: All content is properly centered
- [ ] **Vignette**: Subtle vignette effect visible on chapters

## Browser Compatibility

- [ ] **Chrome/Edge**: All features work
- [ ] **Firefox**: All features work
- [ ] **Safari**: All features work (if available)
- [ ] **Mobile Browsers**: iOS Safari and Chrome Mobile tested

## Data Validation

- [ ] **All Domains Render**: Every domain in teams.json appears
- [ ] **All Members Render**: Every member appears in correct domain
- [ ] **Role Display**: All roles display correctly
- [ ] **Image Paths**: All images load correctly
- [ ] **Missing Data**: Page handles missing members gracefully

## Notes

- Test with actual data from `teams.json`
- Verify all domain IDs match between ChapterSection props and teams.json
- Check that EOC and techBackbone are handled correctly in ChapterSection
- Ensure no domains are duplicated across chapters

