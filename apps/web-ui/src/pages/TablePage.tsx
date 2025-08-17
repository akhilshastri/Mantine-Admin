import { PageContainer } from "shared-ui";
import { PaginationTable } from "../components/Table/PaginationTable";
import { SimpleTable } from "../components/Table/SimpleTable";

export function TablePage() {
  return (
    <PageContainer title="Tables">
      <SimpleTable />
      <PaginationTable />
    </PageContainer>
  );
}
