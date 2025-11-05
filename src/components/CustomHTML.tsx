import { JSX, useEffect, useRef } from 'react';

interface CustomHTMLProps {
  fields: {
    customHTMLContent: {
      value: string;
    };
  };
  params: {
    RenderingIdentifier: string;
    styles: string;
  };
}
const CustomHTML = (props: CustomHTMLProps): JSX.Element => {
  const id = props.params.RenderingIdentifier;
  const styles = props.params.styles;
  const containerRef = useRef<HTMLDivElement>(null);
  const htmlString = props?.fields?.customHTMLContent?.value;

  useEffect(() => {
    if (!htmlString || !containerRef.current) return;

    containerRef.current.innerHTML = '';

    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');

    doc.body.childNodes.forEach((node) => {
      if (node.nodeName !== 'SCRIPT' && node.nodeName !== 'LINK') {
        containerRef.current?.appendChild(node.cloneNode(true));
      }
    });

    doc.querySelectorAll('link[rel="stylesheet"]').forEach((link) => {
      const href = link.getAttribute('href');
      if (href && !document.querySelector(`link[href="${href}"]`)) {
        const styleLink = document.createElement('link');
        styleLink.rel = 'stylesheet';
        styleLink.href = href;
        document.head.appendChild(styleLink);
      }
    });

    doc.querySelectorAll('style').forEach((style) => {
      const styleContent = style.textContent;
      if (styleContent) {
        const newStyle = document.createElement('style');
        newStyle.textContent = styleContent;

        Array.from(style.attributes).forEach((attr) => {
          newStyle.setAttribute(attr.name, attr.value);
        });

        document.head.appendChild(newStyle);
      }
    });

    doc.querySelectorAll('script').forEach((script) => {
      const newScript = document.createElement('script');

      if (script.type) {
        newScript.type = script.type;
      }

      Array.from(script.attributes).forEach((attr) => {
        newScript.setAttribute(attr.name, attr.value);
      });

      if (script.src) {
        newScript.src = script.src;
        newScript.async = false;
        document.body.appendChild(newScript);
      } else {
        newScript.textContent = script.textContent;
        setTimeout(() => {
          containerRef.current?.appendChild(newScript);
        }, 0);
      }
    });

    return () => {
      if (containerRef.current) containerRef.current.innerHTML = '';
    };
  }, [htmlString]);

  return (
    <div className={styles} id={id}>
      <div ref={containerRef}></div>
    </div>
  );
};

export const Default = CustomHTML;
