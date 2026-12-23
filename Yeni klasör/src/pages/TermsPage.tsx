import { useApp } from '../context/AppContext';
import { LegalDocumentLayout } from '../components/legal/LegalDocumentLayout';

export default function TermsPage() {
  const { t } = useApp();
  return (
    <LegalDocumentLayout
      title={t.legal.termsTitle}
      subtitle={t.legal.termsSubtitle}
      sections={t.legal.termsSections}
    />
  );
}
