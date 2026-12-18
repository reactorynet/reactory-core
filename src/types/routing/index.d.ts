/* eslint-disable no-unused-vars */
/// <reference path="../global.d.ts" />

declare namespace Reactory {
  export namespace Routing {
    /**
     * A header or footer for some viewport sizes only. Fields left out are
     * taken from the slot it belongs to; `props` carry over only while the
     * component stays the same.
     */
    export interface IRouteSlotViewport {
      /**
       * Theme breakpoint keys (`xs`, `sm`, `md`, `lg`, `xl`) or device names
       * (`mobile`, `tablet`, `desktop`). Any one of them has to match.
       */
      sizes?: string[];
      /**
       * Smallest viewport width in pixels, inclusive
       */
      minWidth?: number;
      /**
       * Largest viewport width in pixels, inclusive
       */
      maxWidth?: number;
      show?: boolean;
      componentFqn?: string;
      props?: { [key: string]: unknown };
      propsMap?: { [key: string]: unknown };
    }

    /**
     * A component mounted above or below the route body
     */
    export interface IRouteSlot {
      show?: boolean;
      title?: string;
      componentFqn?: string;
      props?: { [key: string]: unknown };
      propsMap?: { [key: string]: unknown };
      /**
       * Overrides per viewport size. The first entry that matches is used; the
       * slot itself covers every other size.
       */
      viewports?: IRouteSlotViewport[];
    }

    /**
     * Route configuration interface
     */
    export interface IReactoryRoute {
      /**
       * The path for the route
       */
      path: string;
      /**
       * indicates if the path should be
       * an exact match
       */
      exact?: boolean;
      /**
       * If set then this path will redirect to a different path
       */
      redirect?: string;

      /**
       * Configuration for the header
       */
      header?: IRouteSlot;

      /**
       * Configuration for footer component
       */
      footer?: IRouteSlot;

      /**
       * Component array that needs to be bound to the route.
       */
      components?: { componentFqn: string; props?: { [key: string]: unknown } }[];
    }

    /**
     * Route handler definition. Adds the render capability to the route handler.
     */
    export interface IReactoryRouteHandler extends IReactoryRoute {
      render: (
        props: unknown,
      ) => unknown;
    }
  }
}