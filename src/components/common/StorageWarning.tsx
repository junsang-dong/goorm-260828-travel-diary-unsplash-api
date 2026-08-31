import { useDiaryContext } from '../../store/DiaryContext';

export function StorageWarning() {
  const { corrupted } = useDiaryContext();

  if (!corrupted) return null;

  return (
    <div className="corrupted-banner" role="alert">
      저장 데이터를 복구하지 못했습니다. 안전하게 초기화되었습니다.
    </div>
  );
}
