import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import type { CountryCode, DiaryPhoto, TravelDiary } from '../../types';
import { countries } from '../../data/countries';
import { cities, getCitiesByCountry, buildSearchQuery } from '../../data/cities';
import { getCountryByCode } from '../../data/countries';
import { StampCard } from '../stamp/StampCard';

const diarySchema = z
  .object({
    countryCode: z.enum(['KR', 'PT', 'JP', 'CN', 'NO', 'IS']),
    cityId: z.string().min(1, '도시를 선택해 주세요'),
    title: z.string().min(2, '제목은 2자 이상').max(50, '제목은 50자 이하'),
    startDate: z.string().min(1, '시작일을 입력해 주세요'),
    endDate: z.string().optional(),
    note: z.string().max(1000, '메모는 1000자 이하').optional(),
    rating: z.union([z.coerce.number().min(1).max(5), z.literal('')]).optional(),
    companions: z.string().optional(),
    tags: z.string().optional(),
  })
  .refine(
    (data) => {
      if (!data.endDate) return true;
      return data.endDate >= data.startDate;
    },
    { message: '종료일은 시작일보다 빠를 수 없습니다', path: ['endDate'] },
  );

export type DiaryFormValues = z.infer<typeof diarySchema>;

export type DiarySubmitValues = Omit<DiaryFormValues, 'tags' | 'rating'> & {
  tags: string[];
  rating?: 1 | 2 | 3 | 4 | 5;
  photo: DiaryPhoto;
};

type DiaryFormProps = {
  defaultValues?: Partial<DiaryFormValues>;
  photo?: DiaryPhoto;
  onPhotoNeeded?: (searchQuery: string) => void;
  onSubmit: (values: DiarySubmitValues) => void;
  submitLabel?: string;
  showPreview?: boolean;
  previewDiary?: Partial<TravelDiary>;
};

export function DiaryForm({
  defaultValues,
  photo,
  onPhotoNeeded,
  onSubmit,
  submitLabel = '저장',
  showPreview = false,
  previewDiary,
}: DiaryFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<DiaryFormValues>({
    resolver: zodResolver(diarySchema),
    defaultValues: {
      countryCode: 'KR',
      cityId: '',
      title: '',
      startDate: new Date().toISOString().split('T')[0],
      endDate: '',
      note: '',
      companions: '',
      tags: '',
      ...defaultValues,
    },
  });

  const countryCode = watch('countryCode') as CountryCode;
  const cityId = watch('cityId');
  const filteredCities = getCitiesByCountry(countryCode);

  const handleFormSubmit = (values: DiaryFormValues) => {
    if (!photo) return;
    const tags = values.tags
      ? values.tags.split(',').map((t) => t.trim()).filter(Boolean).slice(0, 5)
      : [];
    const ratingValue = values.rating === '' || values.rating === undefined
      ? undefined
      : (Number(values.rating) as 1 | 2 | 3 | 4 | 5);
    onSubmit({
      countryCode: values.countryCode,
      cityId: values.cityId,
      title: values.title,
      startDate: values.startDate,
      endDate: values.endDate || undefined,
      note: values.note ?? '',
      rating: ratingValue,
      companions: values.companions,
      photo,
      tags,
    });
  };

  const handleCityChange = (newCityId: string) => {
    const city = cities.find((c) => c.id === newCityId);
    const country = getCountryByCode(countryCode);
    if (city && country && onPhotoNeeded) {
      onPhotoNeeded(buildSearchQuery(city, country.nameEn));
    }
  };

  return (
    <form className="diary-form" onSubmit={handleSubmit(handleFormSubmit)}>
      <div className="form-group">
        <label htmlFor="countryCode">국가</label>
        <select id="countryCode" {...register('countryCode')}>
          {countries.map((c) => (
            <option key={c.code} value={c.code}>
              {c.emoji} {c.nameKo}
            </option>
          ))}
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="cityId">도시</label>
        <select
          id="cityId"
          {...register('cityId', {
            onChange: (e) => handleCityChange(e.target.value),
          })}
        >
          <option value="">도시를 선택하세요</option>
          {filteredCities.map((c) => (
            <option key={c.id} value={c.id}>
              {c.emoji} {c.nameKo} ({c.nameEn})
            </option>
          ))}
        </select>
        {errors.cityId && <span className="form-error">{errors.cityId.message}</span>}
      </div>

      <div className="form-group">
        <label htmlFor="title">제목</label>
        <input id="title" type="text" placeholder="여행 제목" {...register('title')} />
        {errors.title && <span className="form-error">{errors.title.message}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="startDate">시작일</label>
          <input id="startDate" type="date" {...register('startDate')} />
          {errors.startDate && <span className="form-error">{errors.startDate.message}</span>}
        </div>
        <div className="form-group">
          <label htmlFor="endDate">종료일 (선택)</label>
          <input id="endDate" type="date" {...register('endDate')} />
          {errors.endDate && <span className="form-error">{errors.endDate.message}</span>}
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="note">메모</label>
        <textarea id="note" rows={4} placeholder="여행 이야기를 적어 보세요..." {...register('note')} />
        {errors.note && <span className="form-error">{errors.note.message}</span>}
      </div>

      <div className="form-row">
        <div className="form-group">
          <label htmlFor="rating">평점 (1~5)</label>
          <select id="rating" {...register('rating')}>
            <option value="">선택 안 함</option>
            {[1, 2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>{'★'.repeat(n)}</option>
            ))}
          </select>
        </div>
        <div className="form-group">
          <label htmlFor="companions">동행자</label>
          <input id="companions" type="text" placeholder="함께한 사람" {...register('companions')} />
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="tags">태그 (쉼표로 구분, 최대 5개)</label>
        <input id="tags" type="text" placeholder="맛집, 자연, 힐링" {...register('tags')} />
      </div>

      {showPreview && previewDiary && photo && cityId && (
        <div className="form-preview">
          <h3 className="form-preview-title">스탬프 미리보기</h3>
          <StampCard diary={previewDiary as TravelDiary} />
        </div>
      )}

      <button type="submit" className="btn btn-primary btn-full" disabled={!photo}>
        {submitLabel}
      </button>
      {!photo && (
        <p className="form-hint">대표 사진을 먼저 선택해 주세요.</p>
      )}
    </form>
  );
}
