import CustomFields from 'components/CustomFields';
import { useMarketplaceClient } from 'src/hooks/useMarketplaceClient';

export default function CustomHTMLSnippet() {
  const { client, isLoading } = useMarketplaceClient();

  if (isLoading) {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          height: '100vh',
          fontSize: '16px',
          color: '#666',
        }}
      >
        Loading...
      </div>
    );
  }

  return <CustomFields client={client} />;
}
