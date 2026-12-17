import { FormEvent, useState } from "react";
import { useForm, FieldValues } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";

const schema = z.object({
  name: z.string().min(3, "Name must be atleast three characters in length"),
  age: z
    .number({ invalid_type_error: "age is required" })
    .min(18, "Age must be atleast 18"),
});

type FormData = z.infer<typeof schema>;

// interface FormData {
//   name: string;
//   age: number;
// }

function ReactHookForm() {
  //   const form = useForm<FormData>({ resolver: zodResolver(schema) });
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({ resolver: zodResolver(schema) });
  //   console.log(form);
  console.log(register("name"));
  console.log("formState errors", errors);
  const [person, setPerson] = useState({ name: "", age: "" });

  const onSubmit = (data: FieldValues) => {
    console.log("data", data);
    setPerson({ ...person, name: data.name, age: data.age });
  };

  console.log("Person", person);

  //   const handleSubmit = (event: FormEvent) => {
  //     event.preventDefault();
  //     console.log("submitted");

  //     console.log(person);
  //   };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div className="mb-3">
        <label htmlFor="name" className="form-label">
          Name
        </label>
        <input
          //   {...register("name", { required: true, minLength: 3 })}
          {...register("name")}
          id="name"
          type="text"
          className="form-control"
        />
        {/* {errors.name?.type === "required" && (
          <p className="text-danger">Name is required</p>
        )}
        {errors.name?.type === "minLength" && (
          <p className="text-danger">
            Should be atleast 3 characters in length
          </p>
        )} */}
        {errors.name && <p className="text-danger">{errors.name.message}</p>}
      </div>
      <div className="mb-3">
        <label htmlFor="age" className="form-label">
          Age
        </label>
        <input
          {...register("age", { valueAsNumber: true })}
          id="age"
          type="number"
          className="form-control"
        />
        {errors.age && <p className="text-danger">{errors.age.message}</p>}
      </div>
      <button disabled={!isValid} className="btn btn-primary" type="submit">
        Submit
      </button>
    </form>
  );
}

export default ReactHookForm;
