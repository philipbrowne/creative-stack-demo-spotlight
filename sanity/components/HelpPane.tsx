"use client";

import {
  Card,
  Stack,
  Text,
  Heading,
  Box,
  Button,
  Flex,
  Badge,
} from "@sanity/ui";

/**
 * Help Pane Component
 * Custom documentation panel for Sanity Studio
 */
export function HelpPane() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  return (
    <Box padding={4} style={{ maxWidth: "800px", margin: "0 auto" }}>
      <Stack space={5}>
        {/* Header */}
        <Box>
          <Heading as="h1" size={4}>
            📚 Creative Stack Help
          </Heading>
          <Text muted style={{ marginTop: "8px" }}>
            Quick reference guide for managing your site content
          </Text>
        </Box>

        {/* Quick Links */}
        <Card padding={4} radius={2} shadow={1} tone="primary">
          <Stack space={3}>
            <Heading as="h2" size={2}>
              🔗 Quick Links
            </Heading>
            <Flex gap={3} wrap="wrap">
              <Button
                as="a"
                href={siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                mode="ghost"
                text="View Live Site"
                icon={() => <span>🌐</span>}
              />
              <Button
                as="a"
                href={`${siteUrl}/contact`}
                target="_blank"
                rel="noopener noreferrer"
                mode="ghost"
                text="Contact Page"
                icon={() => <span>📧</span>}
              />
            </Flex>
          </Stack>
        </Card>

        {/* Content Types */}
        <Card padding={4} radius={2} shadow={1}>
          <Stack space={4}>
            <Heading as="h2" size={2}>
              📄 Content Types
            </Heading>

            <Box>
              <Flex align="center" gap={2}>
                <Text weight="semibold">Site Settings</Text>
                <Badge tone="caution">Singleton</Badge>
              </Flex>
              <Text muted size={1}>
                Global configuration: site name, tagline, contact email, social
                links, theme, and SEO settings.
              </Text>
            </Box>

            <Box>
              <Flex align="center" gap={2}>
                <Text weight="semibold">About</Text>
                <Badge tone="caution">Singleton</Badge>
              </Flex>
              <Text muted size={1}>
                Your bio, headline, skills, and availability status for the
                About page.
              </Text>
            </Box>

            <Box>
              <Text weight="semibold">Events</Text>
              <Text muted size={1}>
                Performances, concerts, workshops. Automatically sorted into
                Upcoming and Past.
              </Text>
            </Box>

            <Box>
              <Text weight="semibold">Gallery</Text>
              <Text muted size={1}>
                Portfolio images with categories, captions, and photographer
                credits.
              </Text>
            </Box>

            <Box>
              <Text weight="semibold">Media</Text>
              <Text muted size={1}>
                Videos and audio recordings with embed support for YouTube,
                Vimeo, SoundCloud.
              </Text>
            </Box>

            <Box>
              <Text weight="semibold">Credits</Text>
              <Text muted size={1}>
                Performance history and roles for your resume/credits page.
              </Text>
            </Box>

            <Box>
              <Text weight="semibold">Services</Text>
              <Text muted size={1}>
                Teaching, coaching, and consulting offerings with pricing.
              </Text>
            </Box>

            <Box>
              <Text weight="semibold">Press</Text>
              <Text muted size={1}>
                Reviews, articles, and media mentions about your work.
              </Text>
            </Box>
          </Stack>
        </Card>

        {/* Tips */}
        <Card padding={4} radius={2} shadow={1} tone="positive">
          <Stack space={3}>
            <Heading as="h2" size={2}>
              💡 Tips
            </Heading>
            <Stack space={2}>
              <Text size={1}>
                <strong>Images:</strong> Keep under 2MB for best performance.
                Use WebP format when possible.
              </Text>
              <Text size={1}>
                <strong>Alt Text:</strong> Always add descriptive alt text for
                accessibility and SEO.
              </Text>
              <Text size={1}>
                <strong>Slugs:</strong> Click &ldquo;Generate&rdquo; to
                auto-create URL-friendly slugs from titles.
              </Text>
              <Text size={1}>
                <strong>Preview:</strong> Use the Preview tab to see how content
                will look on the live site.
              </Text>
              <Text size={1}>
                <strong>Draft Mode:</strong> Changes are saved as drafts until
                you click &ldquo;Publish&rdquo;.
              </Text>
              <Text size={1}>
                <strong>Archive vs Delete:</strong> Use Archive to hide content
                without permanently deleting it.
              </Text>
            </Stack>
          </Stack>
        </Card>

        {/* Image Guidelines */}
        <Card padding={4} radius={2} shadow={1}>
          <Stack space={3}>
            <Heading as="h2" size={2}>
              🖼️ Image Guidelines
            </Heading>
            <Stack space={2}>
              <Text size={1}>
                <strong>Gallery/Portfolio:</strong> 1600px minimum on longest
                edge
              </Text>
              <Text size={1}>
                <strong>Headshots:</strong> 3:4 portrait ratio (e.g., 1200x1600)
              </Text>
              <Text size={1}>
                <strong>Events:</strong> 16:9 ratio (e.g., 1920x1080)
              </Text>
              <Text size={1}>
                <strong>OG Images:</strong> Exactly 1200x630px for social
                sharing
              </Text>
              <Text size={1}>
                <strong>Formats:</strong> JPG, PNG, or WebP (WebP preferred)
              </Text>
              <Text size={1}>
                <strong>Max Size:</strong> 2MB recommended, 20MB absolute max
              </Text>
            </Stack>
          </Stack>
        </Card>

        {/* Keyboard Shortcuts */}
        <Card padding={4} radius={2} shadow={1}>
          <Stack space={3}>
            <Heading as="h2" size={2}>
              ⌨️ Keyboard Shortcuts
            </Heading>
            <Stack space={2}>
              <Text size={1}>
                <code
                  style={{
                    background: "#1a1a1a",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  Cmd/Ctrl + S
                </code>{" "}
                — Save document
              </Text>
              <Text size={1}>
                <code
                  style={{
                    background: "#1a1a1a",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  Cmd/Ctrl + Shift + P
                </code>{" "}
                — Publish document
              </Text>
              <Text size={1}>
                <code
                  style={{
                    background: "#1a1a1a",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  Cmd/Ctrl + K
                </code>{" "}
                — Search
              </Text>
              <Text size={1}>
                <code
                  style={{
                    background: "#1a1a1a",
                    padding: "2px 6px",
                    borderRadius: "4px",
                  }}
                >
                  Esc
                </code>{" "}
                — Close panel
              </Text>
            </Stack>
          </Stack>
        </Card>

        {/* Support */}
        <Card padding={4} radius={2} shadow={1} tone="caution">
          <Stack space={3}>
            <Heading as="h2" size={2}>
              🆘 Need Help?
            </Heading>
            <Text size={1}>
              For technical issues or feature requests, contact your site
              administrator or developer.
            </Text>
          </Stack>
        </Card>
      </Stack>
    </Box>
  );
}
