import { useState, useMemo } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { DiaryForm, type DiarySubmitValues } from '../components/diary/DiaryForm';
import { PhotoPicker } from '../components/photo/PhotoPicker';
import { StampCard } from '../components/stamp/StampCard';
import { useDiaries } from '../hooks/useDiaries';
import { useToast } from '../components/common/Toast';
import { toDiaryPhoto } from '../services/unsplash';
import { getCityById, getCitiesByCountry, buildSearchQuery } from '../data/cities';
import { countries, getCountryByCode } from '../data/countries';
import type { CountryCode, DiaryPhoto, TravelDiary, UnsplashPhoto } from '../types';

const STEPS = ['도시 선택', '사진 선택', '기록 작성', '미리보기'];

export function DiaryCreatePage() {
  const [searchParams] = useSearchParams();
  const preselectedCity = searchParams.get('city') ?? '';
  const navigate = useNavigate();
  const { addDiary } = useDiaries();
  const { showToast } = useToast();

  const preselected = getCityById(preselectedCity);

  const [step, setStep] = useState(preselected ? 1 : 0);
  const [countryCode, setCountryCode] = useState<CountryCode>(preselected?.countryCode ?? 'KR');
  const [cityId, setCityId] = useState(preselected?.id ?? '');
  const [photo, setPhoto] = useState<DiaryPhoto | null>(null);
  const [formValues, setFormValues] = useState<DiarySubmitValues | null>(null);

  const searchQuery = useMemo(() => {
    const city = getCityById(cityId);
    const country = city ? getCountryByCode(city.countryCode) : undefined;
    if (!city || !country) return '';
    return buildSearchQuery(city, country.nameEn);
  }, [cityId]);

  const handlePhotoSelect = (unsplashPhoto: UnsplashPhoto) => {
    setPhoto(toDiaryPhoto(unsplashPhoto));
  };

  const handleFormSubmit = (values: DiarySubmitValues) => {
    setFormValues(values);
    setStep(3);
  };

  const handleSave = () => {
    if (!formValues || !photo) return;

    const diary = addDiary({
      countryCode: formValues.countryCode,
      cityId: formValues.cityId,
      title: formValues.title,
      startDate: formValues.startDate,
      endDate: formValues.endDate,
      note: formValues.note ?? '',
      rating: formValues.rating,
      companions: formValues.companions,
      tags: formValues.tags,
      photo,
    });

    showToast('여행 기록이 저장되었습니다');
    navigate(`/diaries/${diary.id}`);
  };

  const previewDiary: TravelDiary | undefined =
    formValues && photo
      ? {
          id: 'preview',
          countryCode: formValues.countryCode,
          cityId: formValues.cityId,
          title: formValues.title,
          startDate: formValues.startDate,
          endDate: formValues.endDate,
          note: formValues.note ?? '',
          rating: formValues.rating,
          companions: formValues.companions,
          tags: formValues.tags,
          photo,
          createdAt: '',
          updatedAt: '',
        }
      : undefined;

  const cityOptions = getCitiesByCountry(countryCode);

  return (
    <div className="page container">
      <p className="eyebrow">New Diary</p>
      <h1 className="page-title">새 여행 기록</h1>

      <div className="step-indicator" aria-label="작성 단계">
        {STEPS.map((label, i) => (
          <span
            key={label}
            className={`step-dot${i === step ? ' active' : ''}${i < step ? ' done' : ''}`}
            aria-current={i === step ? 'step' : undefined}
          >
            {label}
          </span>
        ))}
      </div>

      {step === 0 && (
        <div className="step-panel">
          <div className="form-group">
            <label htmlFor="step-country">국가</label>
            <select
              id="step-country"
              value={countryCode}
              onChange={(e) => {
                setCountryCode(e.target.value as CountryCode);
                setCityId('');
              }}
            >
              {countries.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.emoji} {c.nameKo}
                </option>
              ))}
            </select>
          </div>
          <div className="form-group">
            <label htmlFor="step-city">도시</label>
            <select
              id="step-city"
              value={cityId}
              onChange={(e) => setCityId(e.target.value)}
            >
              <option value="">도시를 선택하세요</option>
              {cityOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.nameKo} ({c.nameEn})
                </option>
              ))}
            </select>
          </div>
          <div className="step-actions">
            <button
              type="button"
              className="btn btn-primary"
              disabled={!cityId}
              onClick={() => setStep(1)}
            >
              다음 <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {step === 1 && searchQuery && (
        <div className="step-panel">
          <PhotoPicker
            searchQuery={searchQuery}
            selectedId={photo?.id}
            onSelect={handlePhotoSelect}
          />
          <div className="step-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(0)}>
              <ChevronLeft size={18} /> 이전
            </button>
            <button
              type="button"
              className="btn btn-primary"
              disabled={!photo}
              onClick={() => setStep(2)}
            >
              다음 <ChevronRight size={18} />
            </button>
          </div>
        </div>
      )}

      {step === 2 && photo && (
        <div className="step-panel">
          <DiaryForm
            defaultValues={{ countryCode, cityId }}
            photo={photo}
            onSubmit={handleFormSubmit}
            submitLabel="미리보기"
          />
          <div className="step-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(1)}>
              <ChevronLeft size={18} /> 이전
            </button>
          </div>
        </div>
      )}

      {step === 3 && previewDiary && (
        <div className="step-panel">
          <h2 className="section-title">스탬프 미리보기</h2>
          <div className="preview-stamp">
            <StampCard diary={previewDiary} />
          </div>
          <div className="preview-summary card">
            <h3>{previewDiary.title}</h3>
            <p>{previewDiary.note || '메모 없음'}</p>
            {previewDiary.tags.length > 0 && (
              <div className="tag-list">
                {previewDiary.tags.map((tag) => (
                  <span key={tag} className="chip">{tag}</span>
                ))}
              </div>
            )}
          </div>
          <div className="step-actions">
            <button type="button" className="btn btn-ghost" onClick={() => setStep(2)}>
              <ChevronLeft size={18} /> 이전
            </button>
            <button type="button" className="btn btn-primary" onClick={handleSave}>
              저장하기
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
