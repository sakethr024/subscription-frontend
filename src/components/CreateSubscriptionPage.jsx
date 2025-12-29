import { Formik, Form, Field, ErrorMessage } from "formik";
import { createSubscription } from "../services/api";
import { useNavigate } from "react-router-dom";
import * as Yup from "yup";
import { toast } from "react-toastify";

const CreateSubscriptionPage = () => {
  const navigate = useNavigate();

  const SubscriptionSchema = Yup.object().shape({
    user_email: Yup.string()
      .email("Invalid email format")
      .required("Email is required"),

    plan_name: Yup.string()
      .min(3, "Plan name must be at least 3 characters")
      .required("Plan name is required"),

    monthly_cost: Yup.number()
      .typeError("Monthly cost must be a number")
      .positive("Monthly cost must be greater than 0")
      .required("Monthly cost is required"),

    start_date: Yup.date().required("Start date is required"),

    end_date: Yup.date()
      .required("End date is required")
      .min(Yup.ref("start_date"), "End date cannot be earlier than start date"),

    status: Yup.string()
      .oneOf(["Active", "Expired", "Cancelled"], "Invalid status")
      .required("Status is required"),
  });

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6">
          Create Subscription
        </h2>
        <div className="bg-white shadow-md rounded-xl p-6">

          <Formik
            initialValues={{
              user_email: "",
              plan_name: "",
              start_date: "",
              end_date: "",
              monthly_cost: "",
              status: "Active",
            }}
            validationSchema={SubscriptionSchema}
            onSubmit={async (values, { setSubmitting }) => {
              try {
                await createSubscription(values);
                toast.success("Subscription created successfully");
                navigate("/subscriptions");
              } catch (err) {
                console.error(err);
                toast.error("Failed to create subscription");
              } finally {
                setSubmitting(false);
              }
            }}
          >

            <Form className="space-y-4">

              <div>
                <label className="block font-medium mb-1">Email</label>
                <Field
                  name="user_email"
                  type="email"
                  className="w-full border rounded-md p-2"
                />
                <ErrorMessage
                  name="user_email"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Plan Name</label>
                <Field
                  name="plan_name"
                  className="w-full border rounded-md p-2"
                />
                <ErrorMessage
                  name="plan_name"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Monthly Cost</label>
                <Field
                  name="monthly_cost"
                  type="number"
                  className="w-full border rounded-md p-2"
                />
                <ErrorMessage
                  name="monthly_cost"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Start Date</label>
                <Field
                  name="start_date"
                  type="date"
                  className="w-full border rounded-md p-2"
                />
                <ErrorMessage
                  name="start_date"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">End Date</label>
                <Field
                  name="end_date"
                  type="date"
                  className="w-full border rounded-md p-2"
                />
                <ErrorMessage
                  name="end_date"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div>
                <label className="block font-medium mb-1">Status</label>
                <Field
                  as="select"
                  name="status"
                  className="w-full border rounded-md p-2"
                >
                  <option value="Active">Active</option>
                  <option value="Expired">Expired</option>
                  <option value="Cancelled">Cancelled</option>
                </Field>
                <ErrorMessage
                  name="status"
                  component="div"
                  className="text-red-500 text-sm"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => navigate("/subscriptions")}
                  className="px-4 py-2 border rounded-md"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="px-4 py-2 bg-green-500 text-white rounded-md"
                >
                  Create
                </button>
              </div>

            </Form>

          </Formik>
        </div>
      </div>
    </div>
  );
};

export default CreateSubscriptionPage;

