import BackToTop from '../../components/modules/back-to-top';
import MyExercise from '../../components/modules/my-exercise';
import MyRecordChart from '../../components/modules/my-record-charts';
import MySections from '../../components/modules/my-section';
import MainLayout from '../../layout/main';

const MyRecord = () => {

  return (
    <MainLayout className='mb-[6.4rem] mt-[5.6rem] flex flex-col gap-[2.4rem]'>
      <MySections />
      <MyRecordChart />
      <MyExercise />
      <BackToTop />
    </MainLayout>
  );
};

export default MyRecord;
