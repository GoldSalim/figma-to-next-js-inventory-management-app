"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";

export default function AuthPage() {
  const router = useRouter();

  const [isRegister, setIsRegister] = useState(false);
  const [users, setUsers] = useState<any[]>([]);

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const [registerData, setRegisterData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    password: "",
  });

  const handleRegister = () => {
    const { firstName, lastName, email, phone, password } = registerData;

    if (!firstName || !lastName || !email || !phone || !password) {
      alert("Please fill all fields");
      return;
    }

    const userExists = users.find((user) => user.email === email);

    if (userExists) {
      alert("User already exists");
      return;
    }

    setUsers([...users, registerData]);

    alert("Registration successful. Please login.");
    setIsRegister(false);

    setRegisterData({
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      password: "",
    });
  };

  const handleLogin = () => {
    const user = users.find(
      (u) =>
        u.email === loginData.email &&
        u.password === loginData.password
    );

    if (!user) {
      alert("Invalid login details or register first.");
      return;
    }

    router.push("/dashboard");
  };

  return (
    <main className="min-h-screen bg-[#dfe3e6] flex items-center justify-center p-6">
      <div className="w-full max-w-6xl bg-[#f8f8f8] rounded-sm shadow-sm overflow-hidden">

        {/* LOGIN SECTION */}
        {!isRegister ? (
          <div className="grid md:grid-cols-2">

            {/* LEFT LOGIN FORM */}
            <div className="p-10 flex flex-col justify-center">
              <div className="w-7 h-7 bg-cyan-300 mb-8"></div>

              <h1 className="text-4xl font-semibold mb-5">Login</h1>

              <p className="text-gray-600 mb-8">
                See your growth and get support!
              </p>

              <button className="border border-black rounded-full h-12 mb-6 flex items-center justify-center gap-3">
                Sign in with google
                <span className="text-xl font-bold text-blue-600">G</span>
              </button>

              <div className="space-y-5">
                <div>
                  <label>Email*</label>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={loginData.email}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        email: e.target.value,
                      })
                    }
                    className="w-full h-14 px-4 mt-2 border rounded-md bg-[#edf0f2]"
                  />
                </div>

                <div>
                  <label>Password*</label>
                  <input
                    type="password"
                    placeholder="minimum 8 characters"
                    value={loginData.password}
                    onChange={(e) =>
                      setLoginData({
                        ...loginData,
                        password: e.target.value,
                      })
                    }
                    className="w-full h-14 px-4 mt-2 border rounded-md bg-[#edf0f2]"
                  />
                </div>
              </div>

              <div className="flex justify-between mt-6 text-sm">
                <label className="flex gap-2">
                  <input type="checkbox" />
                  Remember me
                </label>

                <button>Forgot password?</button>
              </div>

              <button
                onClick={handleLogin}
                className="w-full h-14 mt-8 rounded-2xl bg-[#0d1353] text-white"
              >
                Login
              </button>

              <p className="mt-6 text-sm">
                Not registered yet?{" "}
                <button
                  onClick={() => setIsRegister(true)}
                  className="font-semibold text-[#20255f]"
                >
                  Create a new account
                </button>
              </p>
            </div>

            {/* RIGHT IMAGE */}
            <div className="relative min-h-[700px] hidden md:block">
              <Image
                src="/background.png"
                alt="bg"
                fill
                className="object-cover"
              />
            </div>
          </div>
        ) : (

          /* REGISTER SECTION */
          <div className="grid md:grid-cols-2">

            {/* LEFT IMAGE */}
            <div className="relative min-h-[700px] hidden md:block">
              <Image
                src="/background.png"
                alt="bg"
                fill
                className="object-cover"
              />
            </div>

            {/* RIGHT REGISTER FORM */}
            <div className="p-10 flex flex-col justify-center">
              <div className="w-7 h-7 bg-cyan-300 mb-6"></div>

              <h1 className="text-3xl font-semibold mb-3">
                Register
              </h1>

              <p className="text-gray-600 text-sm mb-8 leading-6">
                Manage all your inventory efficiently <br />
                Let's get you all set up so you can verify your
                personal account and begin setting up your work profile.
              </p>

              <div className="grid grid-cols-2 gap-4">
                <input
                  placeholder="First name"
                  value={registerData.firstName}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      firstName: e.target.value,
                    })
                  }
                  className="border h-12 px-3 bg-[#edf0f2]"
                />

                <input
                  placeholder="Last name"
                  value={registerData.lastName}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      lastName: e.target.value,
                    })
                  }
                  className="border h-12 px-3 bg-[#edf0f2]"
                />

                <input
                  placeholder="Enter your email"
                  value={registerData.email}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      email: e.target.value,
                    })
                  }
                  className="border h-12 px-3 bg-[#edf0f2]"
                />

                <input
                  placeholder="Phone no."
                  value={registerData.phone}
                  onChange={(e) =>
                    setRegisterData({
                      ...registerData,
                      phone: e.target.value,
                    })
                  }
                  className="border h-12 px-3 bg-[#edf0f2]"
                />
              </div>

              <input
                type="password"
                placeholder="Password"
                value={registerData.password}
                onChange={(e) =>
                  setRegisterData({
                    ...registerData,
                    password: e.target.value,
                  })
                }
                className="border h-12 px-3 bg-[#edf0f2] mt-4 w-full"
              />

              <label className="flex gap-2 text-sm mt-5">
                <input type="checkbox" />
                I agree to all terms, privacy policies, and fees
              </label>

              <button
                onClick={handleRegister}
                className="w-full h-12 mt-6 rounded-xl bg-[#0d1353] text-white"
              >
                Sign up
              </button>

              <p className="mt-5 text-sm">
                Already have an account?{" "}
                <button
                  onClick={() => setIsRegister(false)}
                  className="font-semibold text-[#20255f]"
                >
                  Log in
                </button>
              </p>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}