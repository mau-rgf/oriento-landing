import { useT } from '@/i18n/context';

const OrientoFooter = () => {
  const { t } = useT('footer');
  return (
    <footer className="bg-[#f8fafd] border-t border-gray-200">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-[62px] py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="font-aldrich text-[18px] text-[#061b31]">oriento</div>
          <p className="text-[12px] text-[#8898a9]">{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default OrientoFooter;
