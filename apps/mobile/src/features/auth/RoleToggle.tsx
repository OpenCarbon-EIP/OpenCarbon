import { ROLE_LABELS, type Role } from '@opencarbon/api';
import { SegmentedControl } from '@opencarbon/ui';

interface RoleToggleProps {
  value: Role;
  onChange: (role: Role) => void;
}

const ROLE_OPTIONS = [
  { value: 'CONSULTANT', label: ROLE_LABELS.CONSULTANT },
  { value: 'COMPANY', label: ROLE_LABELS.COMPANY },
] as const;

export const RoleToggle = ({ value, onChange }: RoleToggleProps) => {
  return <SegmentedControl options={ROLE_OPTIONS} value={value} onChange={onChange} />;
};
