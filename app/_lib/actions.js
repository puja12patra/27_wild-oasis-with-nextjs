"use server";

import { revalidatePath } from "next/cache";
import { auth, signIn, signOut } from "./auth";
import { supabase } from "./supabase";
import { getBookings } from "./data-service";
// import { redirect } from "next/dist/server/api-utils";
import { redirect } from "next/navigation";

//UPDATED GUEST ACTION
export async function updateGuest(formData) {
  //console.log(formData);

  const session = await auth();

  if (!session) throw new Error("You must be logged in");

  const nationalID = formData.get("nationalID");
  const [nationality, countryFlag] = formData.get("nationality").split("%");

  //REGEX with it's test method
  if (!/^[a-zA-Z0-9]{6,12}$/.test(nationalID)) {
    throw new Error("Please provide valid nationalID under 6 - 12");
  } else {
    const updateData = { nationality, countryFlag, nationalID };

    //console.log(updateData);
    const { error } = await supabase
      .from("guests")
      .update(updateData)
      .eq("id", session.user.guestId);
    //   .select()
    //   .single();

    if (error) {
      throw new Error("Guest could not be updated");
    }

    revalidatePath("/account/profile");
  }
}

export async function createBooking(bookingData, formData) {
  //console.log(formData);

  //1) CHECK FOR AUTHENTICATED USER
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  //create Obj which contains all data in formData
  //Object.entries(formData.entries())
  //newBooking
  const newBooking = {
    ...bookingData,
    guestId: session.user.guestId,
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 1000),
    extrasPrice: 0,
    totalPrice: bookingData.cabinPrice,
    isPaid: false,
    hasBreakfast: false,
    status: "unconfirmed",
  };

  //console.log(newBooking);

  const { error } = await supabase.from("bookings").insert([newBooking]);
  // So that the newly created object gets returned!

  if (error) {
    throw new Error("Booking could not be created");
  }

  //5) Revalidation for creating stale data also
  //update done on UI using revalidation in next js after Creation
  //browser cache refresh with new data
  revalidatePath(`/cabins/${bookingData.cabinId}`);

  //6) Redirecting
  redirect("/thankyou")
}

//DELETE ACTION
export async function deleteBooking(bookingId) {
  // For testing
  // await new Promise((res) => setTimeout(res, 2000));
  //throw new Error()

  //1) CHECK FOR AUTHENTICATED USER
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  //2) Authorization
  //Hacker or another person should not delete from my app
  const guestBookings = await getBookings(session.user.guestId);
  const guestBookingIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingIds.includes(bookingId))
    throw new Error("You are not allowd to delete this booking");

  //3) Mutation
  const { error } = await supabase
    .from("bookings")
    .delete()
    .eq("id", bookingId);

  //4) Error Handling
  if (error) {
    throw new Error("Booking could not be deleted");
  }

  //5) Revalidation for updating stale data also
  //update on UI using revalidation in next js after Deletion
  revalidatePath("/account/reservations");
}

//UPDATE ACTION
export async function updateBooking(formData) {
  const bookingId = Number(formData.get("bookingId")); //Must convert the string into number
  //console.log(formData);

  //1) CHECK FOR AUTHENTICATED USER
  const session = await auth();
  if (!session) throw new Error("You must be logged in");

  //2) Authorization
  //Hacker or another person should not delete from my app
  const guestBookings = await getBookings(session.user.guestId);
  const guestBookingIds = guestBookings.map((booking) => booking.id);

  if (!guestBookingIds.includes(bookingId))
    throw new Error("You are not allowd to update this booking");

  //3) Building Update Data
  const updateData = {
    numGuests: Number(formData.get("numGuests")),
    observations: formData.get("observations").slice(0, 1000), //For write limit -->Anything we should know about your stay?
  };

  //4) Mutation
  const { error } = await supabase
    .from("bookings")
    .update(updateData)
    .eq("id", bookingId)
    .select()
    .single();

  //5) Error Handling
  if (error) {
    throw new Error("Booking could not be updated");
  }

  //6) Revalidation for updating stale data also
  revalidatePath(`/account/reservations/edit/${bookingId}`);
  revalidatePath("/account/reservations");

  //7) Redirecting
  redirect("/account/reservations");
}

//SIGNIN ACTION
export async function SignInAction() {
  await signIn("google", { redirectTo: "/account" });
}

//SIGNOUT ACTION
export async function SignOutAction() {
  await signOut({ redirectTo: "/" });
}
