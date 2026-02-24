import { Link } from "react-router";
import { boundary } from "@shopify/shopify-app-react-router/server";
import { authenticate } from "../shopify.server";
import {
  Page,
  Layout,
  Card,
  Button,
  Text,
  BlockStack,
} from "@shopify/polaris";

export const loader = async ({ request }) => {
  await authenticate.admin(request);
  return null;
};

export default function Index() {
  return (
    <Page
      title="Product Variant Manager"
      subtitle="Bulk create and edit Shopify product variants in one place"
    >
      <Layout>
        <Layout.Section>
          <BlockStack gap="400">

            {/* Bulk Edit Variants */}
            <Card>
              <BlockStack gap="200">
                <Text variant="headingSm" fontWeight="semibold">
                  Bulk Edit Variants
                </Text>
                <Text tone="subdued">
                  Update prices, SKUs, inventory, options, and more across multiple products at once.
                </Text>
                <div style={{ textAlign: "right" }}>
                  <Link to="/app/bulk-edit">
                    <Button variant="primary">
                      Open Bulk Editor
                    </Button>
                  </Link>
                </div>
              </BlockStack>
            </Card>

            {/* Bulk Create Variants */}
            <Card>
              <BlockStack gap="200">
                <Text variant="headingSm" fontWeight="semibold">
                  Bulk Create Variants
                </Text>
                <Text tone="subdued">
                  Generate new variants for multiple products in a single action.
                </Text>
                <div style={{ textAlign: "right" }}>
                  <Link to="/app/bulk-create">
                    <Button>
                      Create Variants
                    </Button>
                  </Link>
                </div>
              </BlockStack>
            </Card>

            {/* Product Sync */}
            <Card>
              <BlockStack gap="200">
                <Text variant="headingSm" fontWeight="semibold">
                  Sync Products
                </Text>
                <Text tone="subdued">
                  Sync and refresh your Shopify products and variants data.
                </Text>
                <div style={{ textAlign: "right" }}>
                  <Link to="/app/product-sync">
                    <Button>
                      Sync Now
                    </Button>
                  </Link>
                </div>
              </BlockStack>
            </Card>

            {/* Activity / Logs */}
            <Card>
              <BlockStack gap="200">
                <Text variant="headingSm" fontWeight="semibold">
                  Activity & Logs
                </Text>
                <Text tone="subdued">
                  View recent bulk updates and variant changes.
                </Text>
                <div style={{ textAlign: "right" }}>
                  <Link to="/app/activity">
                    <Button>
                      View Activity
                    </Button>
                  </Link>
                </div>
              </BlockStack>
            </Card>

          </BlockStack>
        </Layout.Section>
      </Layout>
    </Page>
  );
}

export const headers = (headersArgs) => {
  return boundary.headers(headersArgs);
};