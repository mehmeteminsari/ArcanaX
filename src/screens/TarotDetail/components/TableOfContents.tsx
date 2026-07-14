import React from 'react';
import SharedTableOfContents from '@/components/TableOfContents/TableOfContents';
import {getStyles} from '../styles';

interface TableOfContentsProps {
  data: string[];
  visibleIndex: number;
  toggleSection: (index: number) => void;
}

const TableOfContents: React.FC<TableOfContentsProps> = ({
  data,
  visibleIndex,
  toggleSection,
}) => {
  const styles = getStyles();
  return (
    <SharedTableOfContents
      data={data}
      visibleIndex={visibleIndex}
      toggleSection={toggleSection}
      containerStyle={styles.collapsibleMenu}
      itemStyle={styles.collapsibleMenuItem}
      itemTextStyle={styles.collapsibleMenuItemText}
    />
  );
};

export default TableOfContents;
