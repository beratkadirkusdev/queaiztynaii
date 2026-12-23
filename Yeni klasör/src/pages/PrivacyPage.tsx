import { useApp } from '../context/AppContext';
import { LegalDocumentLayout } from '../components/legal/LegalDocumentLayout';

export default function PrivacyPage() {
  const { t } = useApp();
  return (
    <LegalDocumentLayout
      title={t.legal.privacyTitle}
      subtitle={t.legal.privacySubtitle}
      sections={t.legal.privacySections}
    />
  );
}
