import { JSX, useEffect, useState } from 'react';
import { LinkField, TextField } from '@sitecore-content-sdk/nextjs';
import { SitecoreLink } from 'src/core/atom/Link';

// Define the structure of the Link field with target item fields
type ResultsFieldLink = {
  field: {
    link: LinkField & {
      target?: {
        linkTitle: TextField;
        linkDescription: TextField;
      };
    };
  };
};

// Define the fields structure based on the GraphQL query
interface Fields {
  data: {
    datasource: {
      children: {
        results: ResultsFieldLink[];
      };
      field: {
        title: TextField;
      };
    };
  };
}

type MegaNavLinkListProps = {
  params: { [key: string]: string };
  fields: Fields;
  level?: 'one' | 'two';
};

type MegaNavLinkItemProps = {
  index: number;
  total: number;
  field: {
    link: LinkField;
    target?: {
      linkTitle: TextField;
      linkDescription: TextField;
    };
  };
};

// Individual link item component
const MegaNavLinkItem = (props: MegaNavLinkItemProps) => {
  const [descriptionText, setDescriptionText] = useState('');
  const [titleText, setTitleText] = useState('');
  let className = `item${props.index}`;
  className += (props.index + 1) % 2 === 0 ? ' even' : ' odd';
  if (props.index === 0) {
    className += ' first';
  }
  if (props.index + 1 === props.total) {
    className += ' last';
  }

  useEffect(() => {
    const isExternal = props.field.link?.value?.linktype === 'external';

    const safeToString = (val: string | number | undefined): string => {
      return typeof val === 'number' ? val.toString() : val || '';
    };

    // Decode HTML entities like &amp; to &
    const decodeHtmlEntities = (text: string): string => {
      const textarea = document.createElement('textarea');
      textarea.innerHTML = text;
      return textarea.value;
    };

    if (isExternal) {
      const text = decodeHtmlEntities(safeToString(props.field.link?.value?.text));
      const title = decodeHtmlEntities(safeToString(props.field.link?.value?.title));
      setTitleText(text);
      setDescriptionText(title);
    } else {
      // For internal links, use text as title and title as description from link.value
      const text = decodeHtmlEntities(safeToString(props.field.link?.value?.text));
      const title = decodeHtmlEntities(safeToString(props.field.link?.value?.title));
      setTitleText(text);
      setDescriptionText(title);
    }
  }, [props.field]);

  return (
    <li className={className}>
      <div className="field-link">
        <SitecoreLink field={props.field.link}>{titleText}</SitecoreLink>
        {descriptionText && <div>{descriptionText}</div>}
      </div>
    </li>
  );
};

// Main component
export const Default = (props: MegaNavLinkListProps): JSX.Element => {
  const datasource = props.fields?.data?.datasource;
  const { params } = props;
  const { id, styles, icon } = params;
  const title = datasource?.field?.title?.value;
  if (datasource) {
    const list = datasource.children.results
      .filter((element: ResultsFieldLink) => element?.field?.link)
      .map((element: ResultsFieldLink, key: number) => (
        <MegaNavLinkItem
          index={key}
          key={`${key}${element.field.link || ''}`}
          total={datasource.children.results.length}
          field={element.field}
        />
      ));

    return (
      <div className={`${styles} mega-nav-link-list`} id={id}>
        {title && <p className={`linkListTitle ${icon || ''} bsw-icon-text`}>{title}</p>}
        <ul>{list}</ul>
      </div>
    );
  }

  return (
    <div className={styles} id={id}>
      <div className="component-content">
        <h3>Mega Nav Link List</h3>
      </div>
    </div>
  );
};
