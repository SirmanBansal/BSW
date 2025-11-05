import {
  TextField,
  RichTextField,
  ImageField,
  ComponentRendering,
  ComponentParams,
} from '@sitecore-content-sdk/nextjs';

export interface HistoryEntry {
  date: string;
  writtenBy?: string;
  editedBy?: string;
  medicallyReviewedBy?: string;
  copyEditedBy?: string;
}

export interface MedicalReviewFields {
  Heading: TextField;
  SourcesDescription: RichTextField;
  SourcesIcon: ImageField;
  SourcesTitle: TextField;
  SourcesContent: RichTextField;
  HistoryDescription: RichTextField;
  Historyicon: ImageField;
  HistoryTitle: TextField;
  HistoryContent: RichTextField;
}

export interface MedicalReviewProps {
  rendering: ComponentRendering;
  params: ComponentParams;
  fields: MedicalReviewFields;
}

export type TabType = 'sources' | 'history';
