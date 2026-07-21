import { motion } from "framer-motion";
import Logo from "./Logo";
import Background from "./Background";

export default function AuthLayout({
  title,
  subtitle,
  children,
}) {
  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-green-50 via-white to-lime-50">

      <Background />

      <div className="relative z-10 flex min-h-screen items-center justify-center p-5">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .6 }}
          className="
          grid
          max-w-6xl
          overflow-hidden
          rounded-3xl
          bg-white/80
          backdrop-blur-xl
          shadow-2xl
          md:grid-cols-2
          "
        >

          {/* LEFT */}

          <div className="hidden bg-gradient-to-br from-green-100 to-lime-50 p-12 md:flex flex-col justify-between">

            <Logo />

            <motion.img
              src="/farmer-illustration.svg"
              animate={{
                y: [0, -10, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="mx-auto w-80"
            />

            <div>

              <h2 className="text-3xl font-bold text-gray-800">
                Smart Farming with AI
              </h2>

              <p className="mt-4 text-gray-600 leading-7">
                Monitor crops, detect diseases, predict yields,
                check weather, and manage your farm using
                Artificial Intelligence.
              </p>

            </div>

          </div>

          {/* RIGHT */}

          <div className="flex items-center justify-center p-8 md:p-14">

            <div className="w-full max-w-md">

              <div className="md:hidden mb-8">
                <Logo />
              </div>

              <h1 className="text-4xl font-bold text-gray-800">
                {title}
              </h1>

              <p className="mt-2 text-gray-500">
                {subtitle}
              </p>

              <div className="mt-8">
                {children}
              </div>

            </div>

          </div>

        </motion.div>

      </div>

    </div>
  );
}