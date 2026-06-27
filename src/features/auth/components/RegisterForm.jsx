"use client ";

import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useForm } from "react-hook-form";

const RegisterForm = () => {
  const { register, handleSubmit, setValue, watch, reset } = useForm();

  const onSubmit = (data) => {
    console.log(data);
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)} className="border w-[400px] p-10">
      <h2 className="text-2xl font-bold text-center mb-5">Student Register</h2>
      <div className=" flex flex-col gap-5 ">
        <div>
          <Label htmlFor="name">Your Name</Label>
          <Input
            type="text"
            id="your_name"
            name="your_name"
            placeholder="Enter your name"
            className="mb-3"
            {...register("your_name")}
          />
        </div>

        <div>
          <Label htmlFor="email">Your Email</Label>
          <Input
            type="email"
            id="your_email"
            name="your_email"
            placeholder="Enter your email"
            className="mb-3"
            {...register("your_email")}
          />
        </div>

        <div>
          <Label htmlFor="password">Your Password</Label>
          <Input
            type="password"
            id="your_password"
            name="your_password"
            placeholder="Enter your password"
            className="mb-3"
            {...register("your_password")}
          />
        </div>

        <div>
          <Select onValueChange={(value) => setValue("your_fruit", value)}>
            <SelectTrigger className="w-full max-w-48">
              <SelectValue placeholder="Select a fruit" />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                <SelectLabel>Fruits</SelectLabel>
                <SelectItem value="apple">Apple</SelectItem>
                <SelectItem value="banana">Banana</SelectItem>
                <SelectItem value="blueberry">Blueberry</SelectItem>
                <SelectItem value="grapes">Grapes</SelectItem>
                <SelectItem value="pineapple">Pineapple</SelectItem>
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <div className="flex items-center gap-2 mb-3">
          <Checkbox
            id="terms-checkbox"
            name="terms-checkbox"
            checked={watch("terms-checkbox")}
            onCheckedChange={(checked) => setValue("terms-checkbox", checked)}
          />
          <Label htmlFor="terms-checkbox">Accept terms and conditions</Label>
        </div>
      </div>

      <div className="flex gap-3">
        <Button
          onClick={() => reset()}
          className=" bg-red-500 hover:bg-red-600 text-white"
        >
          Cancel
        </Button>
        <Button
          type="submit"
          className=" bg-green-500 hover:bg-green-600 text-white"
        >
          Register
        </Button>
      </div>
    </form>
  );
};

export default RegisterForm;
