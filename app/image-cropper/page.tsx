import HeroImageTool from "../components/HeroImageTool";

export default function ImageCropperPage() {
  return (
    <section className="bg-gray-50 px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Image Cropper
          </h1>
          <p className="mt-3 text-base text-gray-600">
            Adjust image dimensions, format, and file size quickly online.
          </p>
        </div>
        <HeroImageTool />
      </div>
    </section>
  );
}
